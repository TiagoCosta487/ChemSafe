
const express = require('express');
const router = express.Router();
const pool = require('../config/database');
const autorizarAdmin = require('../middleware/autorizarAdmin');


// =====================================================
// LIGAÇÃO REAL À API PUBCHEM
// =====================================================

// Consultar propriedades de um composto no PubChem
async function consultarPubChem(termo) {
    const pesquisa = encodeURIComponent(termo.trim());

    const url = `https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/name/${pesquisa}/property/IUPACName,MolecularFormula,MolecularWeight/JSON`;

    const resposta = await fetch(url);

    if (resposta.status === 404) {
        return null;
    }

    if (!resposta.ok) {
        throw new Error(`PubChem respondeu com HTTP ${resposta.status}`);
    }

    const dados = await resposta.json();
    const composto = dados.PropertyTable?.Properties?.[0];

    if (!composto) {
        return null;
    }

    // Consultar sinónimos para tentar encontrar o número CAS
    let CAS = null;

    try {
        const urlSinonimos = `https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/cid/${composto.CID}/synonyms/JSON`;

        const respostaSinonimos = await fetch(urlSinonimos);

        if (respostaSinonimos.ok) {
            const dadosSinonimos = await respostaSinonimos.json();

            const sinonimos =
                dadosSinonimos.InformationList?.Information?.[0]?.Synonym || [];

            CAS = sinonimos.find(sinonimo =>
                /^\d{2,7}-\d{2}-\d$/.test(sinonimo)
            ) || null;
        }
    } catch (erro) {
        console.log('Não foi possível consultar os sinónimos do PubChem.');
    }

    return {
        pubchem_CID: composto.CID,
        nome_comum: termo.trim(),
        nome_IUPAC: composto.IUPACName || null,
        CAS,
        formula_quimica: composto.MolecularFormula || null,
        massa_molar: composto.MolecularWeight
            ? Number(composto.MolecularWeight)
            : null,
        massa_volumica: null,
        estado_fisico: null
    };
}

// =====================================================
// TESTAR A ROTA PUBCHEM
// =====================================================

router.get('/teste', (req, res) => {
    res.json({
        mensagem: 'Ligação ao PubChem configurada!'
    });
});

// =====================================================
// PESQUISAR COMPOSTOS NA API REAL PUBCHEM
// =====================================================

router.get('/pesquisar', async (req, res) => {
    try {
        const termo = req.query.termo;

        if (!termo || !termo.trim()) {
            return res.status(400).json({
                mensagem: 'Indica o nome ou número CAS do composto.'
            });
        }

        const composto = await consultarPubChem(termo);

        if (!composto) {
            return res.status(404).json({
                mensagem: 'Não foram encontrados compostos no PubChem.'
            });
        }

        res.json({
            modo: 'pubchem_real',
            termo_pesquisado: termo,
            total_encontrado: 1,
            resultados: [composto]
        });

    } catch (erro) {
        console.error('Erro na pesquisa PubChem:', erro.message);

        res.status(502).json({
            mensagem: 'Não foi possível consultar o PubChem neste momento.'
        });
    }
});

// =====================================================
// IMPORTAR COMPOSTO PARA A LISTA DE CANDIDATOS
// =====================================================

router.post('/importar', autorizarAdmin,async (req, res) => {
    try {
        const {
            pubchem_CID,
            nome_comum,
            nome_IUPAC,
            CAS,
            formula_quimica,
            massa_molar,
            massa_volumica,
            estado_fisico
        } = req.body;

        if (
            !pubchem_CID ||
            !nome_comum ||
            !formula_quimica
        ) {
            return res.status(400).json({
                mensagem: 'Faltam dados obrigatórios do composto.'
            });
        }

        const [existente] = await pool.query(
            `SELECT candidato_ID, estado
             FROM CandidatoPubChem
             WHERE pubchem_CID = ?`,
            [pubchem_CID]
        );

        if (existente.length > 0) {
            return res.status(409).json({
                mensagem: 'Este composto já existe na lista de candidatos.',
                candidato: existente[0]
            });
        }

        const [resultado] = await pool.query(
            `INSERT INTO CandidatoPubChem (
                pubchem_CID,
                nome_comum,
                nome_IUPAC,
                CAS,
                formula_quimica,
                massa_molar,
                massa_volumica,
                estado_fisico,
                dados_originais
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                pubchem_CID,
                nome_comum,
                nome_IUPAC || null,
                CAS || null,
                formula_quimica,
                massa_molar ?? null,
                massa_volumica ?? null,
                estado_fisico || null,
                JSON.stringify(req.body)
            ]
        );

        res.status(201).json({
            mensagem: 'Composto adicionado à lista de candidatos.',
            candidato_ID: resultado.insertId,
            estado: 'pendente'
        });

    } catch (erro) {
        console.error('Erro ao importar candidato:', erro.message);

        res.status(500).json({
            mensagem: 'Não foi possível guardar o candidato.'
        });
    }
});

// =====================================================
// CONSULTAR CANDIDATOS
// =====================================================

router.get('/candidatos', autorizarAdmin, async (req, res) => {
    try {
        const [candidatos] = await pool.query(
            `SELECT
                candidato_ID,
                pubchem_CID,
                nome_comum,
                nome_IUPAC,
                CAS,
                formula_quimica,
                massa_molar,
                massa_volumica,
                estado_fisico,
                estado,
                motivo_rejeicao,
                data_consulta,
                data_decisao
             FROM CandidatoPubChem
             ORDER BY data_consulta DESC`
        );

        res.json({
            total: candidatos.length,
            candidatos
        });

    } catch (erro) {
        console.error('Erro ao consultar candidatos:', erro.message);

        res.status(500).json({
            mensagem: 'Não foi possível consultar os candidatos.'
        });
    }
});


// =====================================================
// COMPLETAR DADOS DE UM CANDIDATO (ADMINISTRADOR)
// =====================================================

router.put('/candidatos/:id', autorizarAdmin, async (req, res) => {
    try {
        const {
            nome_comum,
            nome_IUPAC,
            CAS,
            formula_quimica,
            massa_molar,
            massa_volumica,
            estado_fisico
        } = req.body;

        if (
            typeof nome_comum !== 'string' ||
            !nome_comum.trim() ||
            typeof formula_quimica !== 'string' ||
            !formula_quimica.trim() ||
            massa_molar === null ||
            massa_molar === undefined ||
            massa_molar === '' ||
            !Number.isFinite(Number(massa_molar)) ||
            Number(massa_molar) <= 0 ||
            !['solido', 'liquido', 'gasoso'].includes(estado_fisico)
        ) {
            return res.status(400).json({
                mensagem: 'Indica nome, fórmula química, massa molar válida e estado físico.'
            });
        }

        const densidade =
            massa_volumica === null ||
            massa_volumica === undefined ||
            massa_volumica === ''
                ? null
                : Number(massa_volumica);

        if (
            densidade !== null &&
            (!Number.isFinite(densidade) || densidade <= 0)
        ) {
            return res.status(400).json({
                mensagem: 'A massa volúmica deve ser um valor positivo ou ficar vazia.'
            });
        }

        const [resultado] = await pool.query(
            `UPDATE CandidatoPubChem
             SET nome_comum = ?,
                 nome_IUPAC = ?,
                 CAS = ?,
                 formula_quimica = ?,
                 massa_molar = ?,
                 massa_volumica = ?,
                 estado_fisico = ?
             WHERE candidato_ID = ?
               AND estado = 'pendente'`,
            [
                nome_comum.trim(),
                nome_IUPAC?.trim() || null,
                CAS?.trim() || null,
                formula_quimica.trim(),
                Number(massa_molar),
                densidade,
                estado_fisico,
                req.params.id
            ]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Candidato não encontrado ou já analisado.'
            });
        }

        res.json({
            mensagem: 'Dados do candidato atualizados com sucesso.'
        });

    } catch (erro) {
        console.error('Erro ao atualizar candidato:', erro.message);

        res.status(500).json({
            mensagem: 'Não foi possível atualizar o candidato.'
        });
    }
});


// =====================================================
// APROVAR CANDIDATO E ADICIONAR AO CATÁLOGO
// =====================================================


router.post('/candidatos/:id/aprovar', autorizarAdmin, async (req, res) => {
    let conexao;

    try {
        conexao = await pool.getConnection();
        await conexao.beginTransaction();

        const [candidatos] = await conexao.query(
            `SELECT *
             FROM CandidatoPubChem
             WHERE candidato_ID = ?
             FOR UPDATE`,
            [req.params.id]
        );

        if (candidatos.length === 0) {
            await conexao.rollback();

            return res.status(404).json({
                mensagem: 'Candidato não encontrado.'
            });
        }

        const candidato = candidatos[0];

        if (candidato.estado !== 'pendente') {
            await conexao.rollback();

            return res.status(409).json({
                mensagem: 'Este candidato já foi analisado.'
            });
        }

        // Validar todos os dados obrigatórios
        if (
            !candidato.nome_comum?.trim() ||
            !candidato.formula_quimica?.trim() ||
            candidato.massa_molar === null ||
            candidato.massa_molar === undefined ||
            Number(candidato.massa_molar) <= 0 ||
            !['solido', 'liquido', 'gasoso'].includes(candidato.estado_fisico)
        ) {
            await conexao.rollback();

            return res.status(400).json({
                mensagem: 'O candidato não tem todos os dados obrigatórios preenchidos.'
            });
        }

        let produtoID = null;
        let produtoExistente = false;

        // Procurar produto pelo CAS ou pelo CID do PubChem
        const [existentes] = await conexao.query(
            `SELECT produto_ID
             FROM ProdutoQuimico
             WHERE (CAS = ? AND ? IS NOT NULL)
                OR pubchem_ID = ?
             LIMIT 1`,
            [
                candidato.CAS,
                candidato.CAS,
                candidato.pubchem_CID
            ]
        );

        if (existentes.length > 0) {
            produtoID = existentes[0].produto_ID;
            produtoExistente = true;
        }

        // Criar produto apenas se ainda não existir
        if (produtoID === null) {
            const [resultado] = await conexao.query(
                `INSERT INTO ProdutoQuimico (
                    nome_comum,
                    nome_IUPAC,
                    CAS,
                    pubchem_ID,
                    formula_quimica,
                    massa_molar,
                    massa_volumica,
                    estado_fisico
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
                [
                    candidato.nome_comum,
                    candidato.nome_IUPAC,
                    candidato.CAS,
                    candidato.pubchem_CID,
                    candidato.formula_quimica,
                    candidato.massa_molar,
                    candidato.massa_volumica,
                    candidato.estado_fisico
                ]
            );

            produtoID = resultado.insertId;
        }

        // Marcar candidato como aceite
        await conexao.query(
            `UPDATE CandidatoPubChem
             SET estado = 'aceite',
                 produto_ID = ?,
                 data_decisao = NOW()
             WHERE candidato_ID = ?`,
            [produtoID, req.params.id]
        );

        await conexao.commit();

        res.json({
            mensagem: produtoExistente
                ? 'Candidato aprovado e associado a um produto já existente.'
                : 'Candidato aprovado e adicionado ao catálogo.',
            produto_ID: produtoID,
            produto_existente: produtoExistente
        });

    } catch (erro) {
        if (conexao) {
            await conexao.rollback();
        }

        console.error('Erro ao aprovar candidato:', erro.message);

        res.status(500).json({
            mensagem: 'Não foi possível aprovar o candidato.'
        });

    } finally {
        if (conexao) {
            conexao.release();
        }
    }
});


// =====================================================
// REJEITAR CANDIDATO
// =====================================================

router.post('/candidatos/:id/rejeitar', autorizarAdmin, async (req, res) => {
    try {
        const motivo = req.body.motivo_rejeicao;

        if (!motivo || !motivo.trim()) {
            return res.status(400).json({
                mensagem: 'Indica o motivo da rejeição.'
            });
        }

        const [resultado] = await pool.query(
            `UPDATE CandidatoPubChem
             SET estado = 'rejeitado',
                 motivo_rejeicao = ?,
                 data_decisao = NOW()
             WHERE candidato_ID = ?
               AND estado = 'pendente'`,
            [motivo.trim(), req.params.id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Candidato não encontrado ou já analisado.'
            });
        }

        res.json({
            mensagem: 'Candidato rejeitado com sucesso.'
        });

    } catch (erro) {
        console.error('Erro ao rejeitar candidato:', erro.message);

        res.status(500).json({
            mensagem: 'Não foi possível rejeitar o candidato.'
        });
    }
});

module.exports = router;

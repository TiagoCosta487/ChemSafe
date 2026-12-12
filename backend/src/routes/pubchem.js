
const express = require('express');
const router = express.Router();

const pool = require('../config/database');
const autorizarAdmin = require('../middleware/autorizarAdmin');

const URL_PUBCHEM = 'https://pubchem.ncbi.nlm.nih.gov/rest/pug';

// =====================================================
// FUNÇÕES AUXILIARES
// =====================================================

function validarID(valor) {
    const id = Number(valor);
    return Number.isInteger(id) && id > 0 ? id : null;
}

function texto(valor, maximo = 255) {
    if (typeof valor !== 'string') return null;

    const resultado = valor.trim();

    if (!resultado || resultado.length > maximo) {
        return null;
    }

    return resultado;
}

function validarCAS(cas) {
    if (!cas || !/^\d{2,7}-\d{2}-\d$/.test(cas)) {
        return false;
    }

    const digitos = cas.replace(/-/g, '');
    const digitoVerificador = Number(digitos.at(-1));

    let soma = 0;
    let multiplicador = 1;

    for (let i = digitos.length - 2; i >= 0; i--) {
        soma += Number(digitos[i]) * multiplicador;
        multiplicador++;
    }

    return soma % 10 === digitoVerificador;
}

function normalizarDadosPubChem(dados) {
    if (!dados || typeof dados !== 'object') {
        return null;
    }

    const pubchem_ID = validarID(dados.pubchem_ID);
    const nome_comum = texto(dados.nome_comum, 255);
    const nome_IUPAC = dados.nome_IUPAC
        ? texto(dados.nome_IUPAC, 500)
        : null;
    const CAS = dados.CAS ? texto(dados.CAS, 20) : null;
    const formula_quimica = dados.formula_quimica
        ? texto(dados.formula_quimica, 100)
        : null;

    const massa_molar = dados.massa_molar == null ||
        dados.massa_molar === ''
        ? null
        : Number(dados.massa_molar);

    const massa_volumica = dados.massa_volumica == null ||
        dados.massa_volumica === ''
        ? null
        : Number(dados.massa_volumica);

    const estado_fisico = dados.estado_fisico || null;

    if (!pubchem_ID || !nome_comum) {
        return null;
    }

    if (CAS && !validarCAS(CAS)) {
        return null;
    }

    if (
        massa_molar !== null &&
        (!Number.isFinite(massa_molar) || massa_molar <= 0)
    ) {
        return null;
    }

    if (
        massa_volumica !== null &&
        (!Number.isFinite(massa_volumica) || massa_volumica <= 0)
    ) {
        return null;
    }

    if (
        estado_fisico !== null &&
        !['solido', 'liquido', 'gasoso'].includes(estado_fisico)
    ) {
        return null;
    }

    return {
        pubchem_ID,
        nome_comum,
        nome_IUPAC,
        CAS,
        formula_quimica,
        massa_molar,
        massa_volumica,
        estado_fisico
    };
}

async function pedidoPubChem(url) {
    const resposta = await fetch(url, {
        headers: {
            Accept: 'application/json',
            'User-Agent': 'ChemSafe/1.0'
        },
        signal: AbortSignal.timeout(15000)
    });

    if (!resposta.ok) {
        const erro = new Error(
            `O PubChem respondeu com o estado HTTP ${resposta.status}.`
        );

        erro.status = resposta.status;
        throw erro;
    }

    return resposta.json();
}

// =====================================================
// CONSULTAR PUBCHEM
// =====================================================

// Consultar compostos no PubChem por nome, CAS ou fórmula
async function consultarPubChem(termo) {
    const pesquisa = String(termo || '').trim();

    if (!pesquisa) {
        return [];
    }

    async function consultarJSON(url) {
        const resposta = await fetch(url, {
            headers: { Accept: 'application/json' }
        });

        // O PubChem usa 400/404 quando não encontra correspondências
        if (resposta.status === 400 || resposta.status === 404) {
            return null;
        }

        if (!resposta.ok) {
            throw new Error(`PubChem respondeu com HTTP ${resposta.status}`);
        }

        return resposta.json();
    }

    const pesquisaURL = encodeURIComponent(pesquisa);
    let identificadores = [];

    // 1. Tentar procurar por nome comum, IUPAC ou CAS
    const resultadoNome = await consultarJSON(
        `https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/name/${pesquisaURL}/cids/JSON`
    );

    identificadores =
        resultadoNome?.IdentifierList?.CID || [];

    // 2. Se não encontrou, tentar interpretar como fórmula química
    if (identificadores.length === 0) {
        const resultadoFormula = await consultarJSON(
            `https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/fastformula/${pesquisaURL}/cids/JSON`
        );

        identificadores =
            resultadoFormula?.IdentifierList?.CID || [];
    }

    if (identificadores.length === 0) {
        return [];
    }

    // Evitar apresentar uma lista excessivamente grande
    identificadores = [...new Set(identificadores)].slice(0, 10);

    // 3. Obter propriedades dos compostos encontrados
    const listaCID = identificadores.join(',');

    const dadosPropriedades = await consultarJSON(
        `https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/cid/${listaCID}/property/IUPACName,MolecularFormula,MolecularWeight/JSON`
    );

    const propriedades =
        dadosPropriedades?.PropertyTable?.Properties || [];

    // 4. Consultar sinónimos e CAS
    const resultados = await Promise.all(
        propriedades.map(async composto => {
            let sinonimos = [];

            try {
                const dadosSinonimos = await consultarJSON(
                    `https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/cid/${composto.CID}/synonyms/JSON`
                );

                sinonimos =
                    dadosSinonimos?.InformationList
                        ?.Information?.[0]?.Synonym || [];
            } catch (erro) {
                console.warn(
                    `Não foi possível obter sinónimos do CID ${composto.CID}.`
                );
            }

            const CAS = sinonimos.find(sinonimo =>
                /^\d{2,7}-\d{2}-\d$/.test(sinonimo)
            ) || null;

            const nomeComum =
                sinonimos.find(sinonimo =>
                    !/^\d{2,7}-\d{2}-\d$/.test(sinonimo) &&
                    sinonimo.length < 100
                ) || composto.IUPACName || pesquisa;

            return {
                pubchem_CID: composto.CID,
                nome_comum: nomeComum,
                nome_IUPAC: composto.IUPACName || null,
                CAS,
                formula_quimica: composto.MolecularFormula || null,
                massa_molar: composto.MolecularWeight
                    ? Number(composto.MolecularWeight)
                    : null,
                massa_volumica: null,
                estado_fisico: null
            };
        })
    );

    return resultados;
}

// =====================================================
// TESTE DA INTEGRAÇÃO
// =====================================================

router.get('/teste', async (req, res) => {
    try {
        const dados = await pedidoPubChem(
            `${URL_PUBCHEM}/compound/name/water/property/MolecularFormula/JSON`
        );

        return res.json({
            mensagem: 'Ligação ao PubChem estabelecida.',
            resultado: dados?.PropertyTable?.Properties?.[0] || null
        });

    } catch (erro) {
        console.error('Erro no teste PubChem:', erro);

        return res.status(502).json({
            mensagem: 'Não foi possível contactar o PubChem.',
            detalhe: erro.message
        });
    }
});

// =====================================================
// PESQUISAR COMPOSTO NO PUBCHEM
// =====================================================

router.get('/pesquisar', async (req, res) => {
    try {
        const termo = String(req.query.termo || '').trim();

        if (!termo) {
            return res.status(400).json({
                mensagem: 'Indica um nome, número CAS ou fórmula química.'
            });
        }

        const resultados = await consultarPubChem(termo);

        if (resultados.length === 0) {
            return res.status(404).json({
                mensagem: 'Não foram encontrados compostos no PubChem.'
            });
        }

        res.json({
            modo: 'pubchem_real',
            termo_pesquisado: termo,
            total_encontrado: resultados.length,
            resultados
        });

    } catch (erro) {
        console.error('Erro na pesquisa PubChem:', erro);

        res.status(502).json({
            mensagem: 'Não foi possível consultar o PubChem neste momento.',
            detalhe: erro.message
        });
    }
});

// =====================================================
// CRIAR CANDIDATO DE IMPORTAÇÃO
// =====================================================

// A pesquisa não altera o catálogo. Este endpoint cria
// apenas um candidato pendente para revisão administrativa.
router.post('/importar', autorizarAdmin, async (req, res) => {
    try {
        let dados;

        if (req.body?.dados && typeof req.body.dados === 'object') {
            dados = normalizarDadosPubChem(req.body.dados);
        } else {
            const termo = texto(req.body?.termo, 200);

            if (!termo) {
                return res.status(400).json({
                    mensagem: 'Indica o termo a pesquisar ou os dados do candidato.'
                });
            }

            const resultado = await consultarPubChem(termo);
            dados = normalizarDadosPubChem(resultado);
        }

        if (!dados) {
            return res.status(400).json({
                mensagem: 'Os dados recebidos do PubChem são inválidos.'
            });
        }

        const [resultado] = await pool.query(`
            INSERT INTO CandidatoPubChem
            (
                pubchem_ID,
                nome_comum,
                nome_IUPAC,
                CAS,
                formula_quimica,
                massa_molar,
                massa_volumica,
                estado_fisico,
                estado,
                data_consulta,
                dados_originais
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'pendente', NOW(), ?)
        `, [
            dados.pubchem_ID,
            dados.nome_comum,
            dados.nome_IUPAC,
            dados.CAS,
            dados.formula_quimica,
            dados.massa_molar,
            dados.massa_volumica,
            dados.estado_fisico,
            JSON.stringify(dados)
        ]);

        return res.status(201).json({
            mensagem: 'Candidato submetido para revisão.',
            candidato_ID: resultado.insertId,
            estado: 'pendente',
            dados
        });

    } catch (erro) {
        console.error('Erro ao criar candidato PubChem:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao criar candidato de importação.'
        });
    }
});

// =====================================================
// CONSULTAR CANDIDATOS
// =====================================================

router.get('/candidatos', autorizarAdmin, async (req, res) => {
    try {
        const estado = req.query.estado || null;

        if (
            estado &&
            !['pendente', 'aceite', 'rejeitado'].includes(estado)
        ) {
            return res.status(400).json({
                mensagem: 'Estado de candidato inválido.'
            });
        }

        const [candidatos] = await pool.query(`
            SELECT
                candidato_ID,
                pubchem_ID,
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
                data_decisao,
                produto_ID,
                dados_originais
            FROM CandidatoPubChem
            WHERE (? IS NULL OR estado = ?)
            ORDER BY data_consulta DESC
        `, [estado, estado]);

        return res.json(candidatos);

    } catch (erro) {
        console.error('Erro ao consultar candidatos:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao consultar candidatos PubChem.'
        });
    }
});

// =====================================================
// EDITAR CANDIDATO PENDENTE
// =====================================================

router.put('/candidatos/:id', autorizarAdmin, async (req, res) => {
    try {
        const candidato_ID = validarID(req.params.id);

        if (!candidato_ID) {
            return res.status(400).json({
                mensagem: 'ID de candidato inválido.'
            });
        }

        const dados = normalizarDadosPubChem(req.body);

        if (!dados) {
            return res.status(400).json({
                mensagem: 'Os dados do candidato são inválidos.'
            });
        }

        const [resultado] = await pool.query(`
            UPDATE CandidatoPubChem
            SET
                pubchem_ID = ?,
                nome_comum = ?,
                nome_IUPAC = ?,
                CAS = ?,
                formula_quimica = ?,
                massa_molar = ?,
                massa_volumica = ?,
                estado_fisico = ?,
                dados_originais = ?
            WHERE candidato_ID = ?
              AND estado = 'pendente'
        `, [
            dados.pubchem_ID,
            dados.nome_comum,
            dados.nome_IUPAC,
            dados.CAS,
            dados.formula_quimica,
            dados.massa_molar,
            dados.massa_volumica,
            dados.estado_fisico,
            JSON.stringify(dados),
            candidato_ID
        ]);

        if (resultado.affectedRows === 0) {
            const [existentes] = await pool.query(
                `SELECT candidato_ID, estado
                 FROM CandidatoPubChem
                 WHERE candidato_ID = ?`,
                [candidato_ID]
            );

            if (existentes.length === 0) {
                return res.status(404).json({
                    mensagem: 'Candidato não encontrado.'
                });
            }

            return res.status(409).json({
                mensagem: 'Só é possível editar candidatos pendentes.'
            });
        }

        return res.json({
            mensagem: 'Candidato atualizado.'
        });

    } catch (erro) {
        console.error('Erro ao editar candidato:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao editar candidato.'
        });
    }
});

// =====================================================
// APROVAR CANDIDATO
// =====================================================

router.post('/candidatos/:id/aprovar', autorizarAdmin, async (req, res) => {
    const conn = await pool.getConnection();

    try {
        const candidato_ID = validarID(req.params.id);

        if (!candidato_ID) {
            return res.status(400).json({
                mensagem: 'ID de candidato inválido.'
            });
        }

        await conn.beginTransaction();

        const [candidatos] = await conn.query(`
            SELECT *
            FROM CandidatoPubChem
            WHERE candidato_ID = ?
            FOR UPDATE
        `, [candidato_ID]);

        if (candidatos.length === 0) {
            await conn.rollback();

            return res.status(404).json({
                mensagem: 'Candidato não encontrado.'
            });
        }

        const candidato = candidatos[0];

        if (candidato.estado !== 'pendente') {
            await conn.rollback();

            return res.status(409).json({
                mensagem: 'Este candidato já foi decidido.'
            });
        }

        const dados = normalizarDadosPubChem(candidato);

        if (!dados || !dados.CAS || !dados.formula_quimica ||
            !dados.nome_IUPAC || !dados.massa_molar) {
            await conn.rollback();

            return res.status(400).json({
                mensagem: 'O candidato não contém todos os dados essenciais para aprovação.'
            });
        }

        // Verificar duplicados separadamente para não associar
        // silenciosamente um CID a um produto com outro CAS.
        const [porCAS] = await conn.query(
            `SELECT produto_ID, CAS, pubchem_ID
             FROM ProdutoQuimico
             WHERE CAS = ?
             LIMIT 1
             FOR UPDATE`,
            [dados.CAS]
        );

        const [porCID] = await conn.query(
            `SELECT produto_ID, CAS, pubchem_ID
             FROM ProdutoQuimico
             WHERE pubchem_ID = ?
             LIMIT 1
             FOR UPDATE`,
            [dados.pubchem_ID]
        );

        let produto_ID = null;

        if (porCAS.length > 0 && porCID.length > 0) {
            if (porCAS[0].produto_ID !== porCID[0].produto_ID) {
                await conn.rollback();

                return res.status(409).json({
                    mensagem: 'O CAS e o PubChem ID já estão associados a produtos diferentes. É necessária análise manual.'
                });
            }

            produto_ID = porCAS[0].produto_ID;

        } else if (porCAS.length > 0 || porCID.length > 0) {
            const existente = porCAS[0] || porCID[0];

            // Não substituir identificadores existentes
            // nem fundir produtos automaticamente.
            if (
                (existente.CAS && existente.CAS !== dados.CAS) ||
                (existente.pubchem_ID &&
                    Number(existente.pubchem_ID) !== dados.pubchem_ID)
            ) {
                await conn.rollback();

                return res.status(409).json({
                    mensagem: 'Foi encontrado um produto com identificadores diferentes. A associação exige revisão manual.'
                });
            }

            produto_ID = existente.produto_ID;

        } else {
            const [insercao] = await conn.query(`
                INSERT INTO ProdutoQuimico
                (
                    nome_comum,
                    nome_IUPAC,
                    CAS,
                    pubchem_ID,
                    formula_quimica,
                    massa_molar,
                    massa_volumica,
                    estado_fisico,
                    ativo
                )
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)
            `, [
                dados.nome_comum,
                dados.nome_IUPAC,
                dados.CAS,
                dados.pubchem_ID,
                dados.formula_quimica,
                dados.massa_molar,
                dados.massa_volumica,
                dados.estado_fisico
            ]);

            produto_ID = insercao.insertId;
        }

        await conn.query(`
            UPDATE CandidatoPubChem
            SET
                estado = 'aceite',
                produto_ID = ?,
                data_decisao = NOW(),
                motivo_rejeicao = NULL
            WHERE candidato_ID = ?
        `, [produto_ID, candidato_ID]);

        await conn.commit();

        return res.json({
            mensagem: 'Candidato aprovado.',
            candidato_ID,
            produto_ID,
            estado: 'aceite'
        });

    } catch (erro) {
        await conn.rollback();
        console.error('Erro ao aprovar candidato:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao aprovar candidato PubChem.'
        });

    } finally {
        conn.release();
    }
});

// =====================================================
// REJEITAR CANDIDATO
// =====================================================

router.post('/candidatos/:id/rejeitar', autorizarAdmin, async (req, res) => {
    try {
        const candidato_ID = validarID(req.params.id);

        if (!candidato_ID) {
            return res.status(400).json({
                mensagem: 'ID de candidato inválido.'
            });
        }

        const motivo = texto(req.body?.motivo, 2000);

        if (!motivo) {
            return res.status(400).json({
                mensagem: 'Indica o motivo da rejeição.'
            });
        }

        const [resultado] = await pool.query(`
            UPDATE CandidatoPubChem
            SET
                estado = 'rejeitado',
                motivo_rejeicao = ?,
                data_decisao = NOW()
            WHERE candidato_ID = ?
              AND estado = 'pendente'
        `, [motivo, candidato_ID]);

        if (resultado.affectedRows === 0) {
            const [existentes] = await pool.query(
                `SELECT candidato_ID, estado
                 FROM CandidatoPubChem
                 WHERE candidato_ID = ?`,
                [candidato_ID]
            );

            if (existentes.length === 0) {
                return res.status(404).json({
                    mensagem: 'Candidato não encontrado.'
                });
            }

            return res.status(409).json({
                mensagem: 'Só é possível rejeitar candidatos pendentes.'
            });
        }

        return res.json({
            mensagem: 'Candidato rejeitado.',
            estado: 'rejeitado'
        });

    } catch (erro) {
        console.error('Erro ao rejeitar candidato:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao rejeitar candidato.'
        });
    }
});



// ======================================================
// IMPORTAR OS 35 NOVOS COMPOSTOS PARA CANDIDATOS
// ======================================================

router.post('/catalogo-55/importar', autorizarAdmin, async (req, res) => {
    const conn = await pool.getConnection();

    const resultado = {
        total_processados: 0,
        candidatos_criados: 0,
        ja_existentes: 0,
        pendentes_validacao: 0,
        erros: []
    };

    try {
        await conn.beginTransaction();

        // Os 20 produtos existentes não são recriados.
        const novosCompostos = catalogo55.filter(
            composto => !composto.existente
        );

        resultado.total_processados = novosCompostos.length;

        for (const composto of novosCompostos) {
            try {
                const dados = await obterPropriedadesCatalogo(composto);

                if (
                    dados.estado_consulta !== 'encontrado' ||
                    !dados.pubchem_ID ||
                    !dados.formula_quimica
                ) {
                    resultado.pendentes_validacao++;

                    resultado.erros.push({
                        composto: composto.nome,
                        motivo: 'Dados insuficientes no PubChem.'
                    });

                    continue;
                }

                // Verificar se o produto já existe no catálogo.
                const [produtos] = await conn.query(
                    `SELECT produto_ID
                     FROM ProdutoQuimico
                     WHERE pubchem_ID = ?
                        OR (CAS = ? AND ? IS NOT NULL)
                     LIMIT 1`,
                    [
                        dados.pubchem_ID,
                        dados.CAS,
                        dados.CAS
                    ]
                );

                if (produtos.length > 0) {
                    resultado.ja_existentes++;
                    continue;
                }

                // Verificar se já existe um candidato com o mesmo CID ou CAS.
                const [candidatos] = await conn.query(
                    `SELECT candidato_ID
                     FROM CandidatoPubChem
                     WHERE pubchem_CID = ?
                        OR (CAS = ? AND ? IS NOT NULL)
                     LIMIT 1`,
                    [
                        dados.pubchem_ID,
                        dados.CAS,
                        dados.CAS
                    ]
                );

                if (candidatos.length > 0) {
                    resultado.ja_existentes++;
                    continue;
                }

                // Aguardar validação do administrador.
                await conn.query(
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
                        dados.pubchem_ID,
                        composto.nome,
                        dados.nome_IUPAC,
                        dados.CAS,
                        dados.formula_quimica,
                        dados.massa_molar,
                        null,
                        null,
                        JSON.stringify({
                            fonte: 'PubChem PUG REST',
                            nome_pesquisado: composto.pesquisa,
                            massa_exata: dados.massa_exata,
                            XLogP: dados.XLogP,
                            CAS_candidatos: dados.CAS ? [dados.CAS] : [],
                            dados_completos: dados
                        })
                    ]
                );

                resultado.candidatos_criados++;

            } catch (erroComposto) {
                resultado.erros.push({
                    composto: composto.nome,
                    motivo: erroComposto.message
                });
            }

            // Respeitar o intervalo entre pedidos ao PubChem.
            await new Promise(resolve => setTimeout(resolve, 250));
        }

        await conn.commit();

        return res.status(200).json({
            mensagem: 'Processamento do catálogo concluído.',
            ...resultado
        });

    } catch (erro) {
        await conn.rollback();

        console.error('Erro na importação do catálogo:', erro);

        return res.status(500).json({
            mensagem: 'Não foi possível importar o catálogo.',
            erro: erro.message
        });

    } finally {
        conn.release();
    }
});

// ======================================================
// CATÁLOGO CHEMSAFE — 55 COMPOSTOS
// Consulta de propriedades através do PubChem
// ======================================================

const catalogo55 = [
    // 20 compostos já existentes
    { nome: 'Acetona', pesquisa: 'Acetone', existente: true, CAS: '67-64-1', produto_ID: 1 },
    { nome: 'Etanol', pesquisa: 'Ethanol', existente: true, CAS: '64-17-5', produto_ID: 2 },
    { nome: 'Hidróxido de sódio', pesquisa: 'Sodium hydroxide', existente: true, CAS: '1310-73-2', produto_ID: 3 },
    { nome: 'Metanol', pesquisa: 'Methanol', existente: true, CAS: '67-56-1', produto_ID: 4 },
    { nome: 'Cloreto de hidrogénio', pesquisa: 'Hydrogen chloride', existente: true, CAS: '7647-01-0', produto_ID: 5 },
    { nome: 'Ácido sulfúrico', pesquisa: 'Sulfuric acid', existente: true, CAS: '7664-93-9', produto_ID: 7 },
    { nome: 'Ácido nítrico fumegante vermelho', pesquisa: null, existente: true, CAS: '8007-58-7', produto_ID: 8, mistura: true },
    { nome: 'Ácido acético glacial', pesquisa: 'Acetic acid', existente: true, CAS: '64-19-7', produto_ID: 9 },
    { nome: 'Isopropanol', pesquisa: 'Isopropyl alcohol', existente: true, CAS: '67-63-0', produto_ID: 10 },
    { nome: 'Tolueno', pesquisa: 'Toluene', existente: true, CAS: '108-88-3', produto_ID: 11 },
    { nome: 'n-Hexano', pesquisa: 'Hexane', existente: true, CAS: '110-54-3', produto_ID: 12 },
    { nome: 'Acetato de etilo', pesquisa: 'Ethyl acetate', existente: true, CAS: '141-78-6', produto_ID: 13 },
    { nome: 'Glicerina', pesquisa: 'Glycerol', existente: true, CAS: '56-81-5', produto_ID: 14 },
    { nome: 'Carbonato de cálcio', pesquisa: 'Calcium carbonate', existente: true, CAS: '471-34-1', produto_ID: 15 },
    { nome: 'Clorato de sódio', pesquisa: 'Sodium chlorate', existente: true, CAS: '7775-09-9', produto_ID: 16 },
    { nome: 'Sulfato de cobre pentahidratado', pesquisa: 'Copper sulfate pentahydrate', existente: true, CAS: '7758-99-8', produto_ID: 17 },
    { nome: 'Permanganato de potássio', pesquisa: 'Potassium permanganate', existente: true, CAS: '7722-64-7', produto_ID: 18 },
    { nome: 'Bicarbonato de sódio', pesquisa: 'Sodium bicarbonate', existente: true, CAS: '144-55-8', produto_ID: 19 },
    { nome: 'Peróxido de hidrogénio 30%', pesquisa: 'Hydrogen peroxide', existente: true, CAS: '7722-84-1', produto_ID: 20, concentracao: '30%' },
    { nome: 'Amónia anidra', pesquisa: 'Ammonia', existente: true, CAS: '7664-41-7', produto_ID: 21 },

    // 23 compostos novos da lista original, sem duplicações
    { nome: 'Propan-1-ol', pesquisa: '1-Propanol', CAS: null },
    { nome: 'Butan-2-ona', pesquisa: '2-Butanone', CAS: null },
    { nome: 'Éter dietílico', pesquisa: 'Diethyl ether', CAS: null },
    { nome: 'Benzeno', pesquisa: 'Benzene', CAS: null },
    { nome: 'Ciclo-hexano', pesquisa: 'Cyclohexane', CAS: null },
    { nome: 'n-Heptano', pesquisa: 'Heptane', CAS: null },
    { nome: 'Butan-1-ol', pesquisa: '1-Butanol', CAS: null },
    { nome: 'Ácido fórmico', pesquisa: 'Formic acid', CAS: null },
    { nome: 'Ácido fosfórico', pesquisa: 'Phosphoric acid', CAS: null },
    { nome: 'Ácido nítrico', pesquisa: 'Nitric acid', CAS: null },
    { nome: 'Cloreto de sódio', pesquisa: 'Sodium chloride', CAS: null },
    { nome: 'Cloreto de potássio', pesquisa: 'Potassium chloride', CAS: null },
    { nome: 'Cloreto de cálcio', pesquisa: 'Calcium chloride', CAS: null },
    { nome: 'Sulfato de magnésio heptahidratado', pesquisa: 'Magnesium sulfate heptahydrate', CAS: null },
    { nome: 'Carbonato de sódio', pesquisa: 'Sodium carbonate', CAS: null },
    { nome: 'Hidróxido de potássio', pesquisa: 'Potassium hydroxide', CAS: null },
    { nome: 'Hidróxido de cálcio', pesquisa: 'Calcium hydroxide', CAS: null },
    { nome: 'Sulfato de zinco heptahidratado', pesquisa: 'Zinc sulfate heptahydrate', CAS: null },
    { nome: 'D-glucose', pesquisa: 'D-Glucose', CAS: null },
    { nome: 'Sacarose', pesquisa: 'Sucrose', CAS: null },
    { nome: 'Ureia', pesquisa: 'Urea', CAS: null },
    { nome: 'Ácido cítrico', pesquisa: 'Citric acid', CAS: null },
    { nome: 'Acetato de sódio trihidratado', pesquisa: 'Sodium acetate trihydrate', CAS: null },

    // 12 compostos adicionais para completar 55 espécies distintas
    { nome: 'Nitrato de potássio', pesquisa: 'Potassium nitrate', CAS: null },
    { nome: 'Sulfato de potássio', pesquisa: 'Potassium sulfate', CAS: null },
    { nome: 'Cloreto de amónio', pesquisa: 'Ammonium chloride', CAS: null },
    { nome: 'Iodeto de potássio', pesquisa: 'Potassium iodide', CAS: null },
    { nome: 'Nitrato de sódio', pesquisa: 'Sodium nitrate', CAS: null },
    { nome: 'Tiossulfato de sódio pentahidratado', pesquisa: 'Sodium thiosulfate pentahydrate', CAS: null },
    { nome: 'Ácido bórico', pesquisa: 'Boric acid', CAS: null },
    { nome: 'Óxido de magnésio', pesquisa: 'Magnesium oxide', CAS: null },
    { nome: 'Óxido de zinco', pesquisa: 'Zinc oxide', CAS: null },
    { nome: 'Ácido oxálico dihidratado', pesquisa: 'Oxalic acid dihydrate', CAS: null },
    { nome: 'Sulfato de cálcio dihidratado', pesquisa: 'Calcium sulfate dihydrate', CAS: null },
    { nome: 'Di-hidrogenofosfato de potássio', pesquisa: 'Potassium dihydrogen phosphate', CAS: null }
];

// Consultar propriedades de um composto no PubChem
async function obterPropriedadesCatalogo(composto) {
    if (!composto.pesquisa) {
        return {
            ...composto,
            estado_consulta: 'validacao_manual',
            motivo: 'Mistura comercial: requer dados específicos da formulação.'
        };
    }

    const nome = encodeURIComponent(composto.pesquisa);

    const url =
        `https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/name/${nome}` +
        '/property/IUPACName,MolecularFormula,MolecularWeight,ExactMass,XLogP/JSON';

    const resposta = await fetch(url);

    if (resposta.status === 404) {
        return {
            ...composto,
            estado_consulta: 'nao_encontrado'
        };
    }

    if (!resposta.ok) {
        throw new Error(`PubChem respondeu com HTTP ${resposta.status}`);
    }

    const dados = await resposta.json();
    const propriedade = dados.PropertyTable?.Properties?.[0];

    const sinonimosURL =
    `https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/cid/${propriedade.CID}/synonyms/JSON`;

const sinonimosResposta = await fetch(sinonimosURL);

let CAS = null;

if (sinonimosResposta.ok) {
    const sinonimosDados = await sinonimosResposta.json();

    const sinonimos =
        sinonimosDados.InformationList?.Information?.[0]?.Synonym || [];

    const candidatosCAS = [
        ...new Set(sinonimos.filter(s => /^\d{2,7}-\d{2}-\d$/.test(s)))
    ];

    if (composto.CAS && candidatosCAS.includes(composto.CAS)) {
        CAS = composto.CAS;
    } else if (candidatosCAS.length === 1) {
        CAS = candidatosCAS[0];
    }
}

    if (!propriedade) {
        return {
            ...composto,
            estado_consulta: 'nao_encontrado'
        };
    }

    return {
        ...composto,
        pubchem_ID: propriedade.CID,
        nome_IUPAC: propriedade.IUPACName || null,
        formula_quimica: propriedade.MolecularFormula || null,
        massa_molar: propriedade.MolecularWeight
            ? Number(propriedade.MolecularWeight)
            : null,
        massa_exata: propriedade.ExactMass
            ? Number(propriedade.ExactMass)
            : null,
        XLogP: propriedade.XLogP ?? null,
        estado_consulta: 'encontrado',
        fonte: 'PubChem PUG REST'
    };
}

// Consulta administrativa do catálogo completo
router.get('/catalogo-55', autorizarAdmin, async (req, res) => {
    const resultados = [];

    for (const composto of catalogo55) {
        try {
            const resultado = await obterPropriedadesCatalogo(composto);
            resultados.push(resultado);
        } catch (erro) {
            resultados.push({
                ...composto,
                estado_consulta: 'erro',
                motivo: erro.message
            });
        }

        // Respeitar o limite de pedidos do PubChem
        await new Promise(resolve => setTimeout(resolve, 250));
    }

    return res.json({
        total_catalogo: catalogo55.length,
        encontrados: resultados.filter(c => c.estado_consulta === 'encontrado').length,
        pendentes: resultados.filter(c => c.estado_consulta !== 'encontrado').length,
        resultados
    });
});

module.exports = router;

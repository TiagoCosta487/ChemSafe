
const express = require('express');
const path = require('path');
const fs = require('fs');

const router = express.Router();

const pool = require('../config/database');
const autorizarAdmin = require('../middleware/autorizarAdmin');

// A pasta contém os documentos PDF utilizados pelo ChemSafe.
const PASTA_FDS = path.resolve(__dirname, '../../dados/fds');

const ESTADOS_VALIDOS = [
    'por_verificar',
    'validada',
    'rejeitada'
];

const AMBITOS_VALIDOS = [
    'substancia_pura',
    'solucao',
    'mistura',
    'nao_determinado'
];

// =====================================================
// FUNÇÕES AUXILIARES
// =====================================================

function validarID(valor) {
    const id = Number(valor);

    return Number.isInteger(id) && id > 0
        ? id
        : null;
}

function textoValido(valor) {
    return typeof valor === 'string' &&
        valor.trim().length > 0;
}

// Validar datas no formato AAAA-MM-DD.
function validarData(data) {
    if (data === null || data === undefined || data === '') {
        return true;
    }

    if (
        typeof data !== 'string' ||
        !/^\d{4}-\d{2}-\d{2}$/.test(data)
    ) {
        return false;
    }

    const [ano, mes, dia] = data.split('-').map(Number);

    const dataVerificada = new Date(
        Date.UTC(ano, mes - 1, dia)
    );

    return (
        dataVerificada.getUTCFullYear() === ano &&
        dataVerificada.getUTCMonth() === mes - 1 &&
        dataVerificada.getUTCDate() === dia
    );
}

// Garantir que o documento é um caminho relativo
// dentro da pasta dados/fds e que tem extensão PDF.
function validarDocumento(documento) {
    if (!textoValido(documento)) {
        return false;
    }

    const caminho = documento.trim();

    if (
        path.isAbsolute(caminho) ||
        caminho.includes('..') ||
        !/\.pdf$/i.test(caminho)
    ) {
        return false;
    }

    const caminhoCompleto = path.resolve(
        __dirname,
        '../..',
        caminho
    );

    return (
        caminhoCompleto.startsWith(PASTA_FDS + path.sep) ||
        caminhoCompleto === PASTA_FDS
    );
}

// Preparar e validar os dados enviados pelo administrador.
function obterCamposFDS(body) {
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return {
            erro: 'Os dados enviados são inválidos.'
        };
    }

    const produto_ID = validarID(body.produto_ID);

    const dados = {
        produto_ID,
        versao: typeof body.versao === 'string'
            ? body.versao.trim()
            : '',

        data_emissao: body.data_emissao || null,
        data_revisao: body.data_revisao || null,

        idioma: typeof body.idioma === 'string'
            ? body.idioma.trim()
            : '',

        fornecedor: typeof body.fornecedor === 'string'
            ? body.fornecedor.trim()
            : '',

        documento: typeof body.documento === 'string'
            ? body.documento.trim()
            : '',

        ambito_aplicacao: body.ambito_aplicacao ||
            'nao_determinado',

        concentracao: body.concentracao === '' ||
            body.concentracao === undefined
            ? null
            : body.concentracao,

        unidade_concentracao: body.unidade_concentracao
            ? String(body.unidade_concentracao).trim()
            : null,

        pureza: body.pureza === '' ||
            body.pureza === undefined
            ? null
            : body.pureza,

        forma_apresentacao: body.forma_apresentacao
            ? String(body.forma_apresentacao).trim()
            : null,

        url_fonte: body.url_fonte
            ? String(body.url_fonte).trim()
            : null,

        data_consulta: body.data_consulta || null,

        observacoes_aplicabilidade:
            body.observacoes_aplicabilidade
                ? String(body.observacoes_aplicabilidade).trim()
                : null
    };

    if (!dados.produto_ID) {
        return {
            erro: 'ID de produto inválido.'
        };
    }

    if (
        !dados.versao ||
        !dados.data_emissao ||
        !dados.idioma ||
        !dados.fornecedor ||
        !dados.documento
    ) {
        return {
            erro: 'Preenche todos os campos obrigatórios.'
        };
    }

    if (!validarData(dados.data_emissao) ||
        !validarData(dados.data_revisao) ||
        !validarData(dados.data_consulta)) {
        return {
            erro: 'Uma das datas indicadas não é válida.'
        };
    }

    if (!AMBITOS_VALIDOS.includes(dados.ambito_aplicacao)) {
        return {
            erro: 'Âmbito de aplicação inválido.'
        };
    }

    if (!validarDocumento(dados.documento)) {
        return {
            erro: 'O documento deve ser um caminho PDF válido dentro da pasta dados/fds.'
        };
    }

    if (
        dados.concentracao !== null &&
        (
            dados.concentracao === null ||
            dados.concentracao === '' ||
            !Number.isFinite(Number(dados.concentracao)) ||
            Number(dados.concentracao) < 0
        )
    ) {
        return {
            erro: 'Concentração inválida.'
        };
    }

    if (
        dados.pureza !== null &&
        (
            !Number.isFinite(Number(dados.pureza)) ||
            Number(dados.pureza) < 0 ||
            Number(dados.pureza) > 100
        )
    ) {
        return {
            erro: 'A pureza deve estar entre 0 e 100%.'
        };
    }

    if (
        dados.concentracao !== null &&
        !dados.unidade_concentracao
    ) {
        return {
            erro: 'Indica a unidade da concentração.'
        };
    }

    if (
        dados.url_fonte &&
        !/^https?:\/\//i.test(dados.url_fonte)
    ) {
        return {
            erro: 'O URL da fonte deve começar por http:// ou https://.'
        };
    }

    // Converter valores numéricos depois da validação.
    dados.concentracao = dados.concentracao === null
        ? null
        : Number(dados.concentracao);

    dados.pureza = dados.pureza === null
        ? null
        : Number(dados.pureza);

    return { dados };
}

// Confirmar a existência do produto químico.
async function obterProduto(produto_ID) {
    const [produtos] = await pool.query(
        `SELECT produto_ID
         FROM ProdutoQuimico
         WHERE produto_ID = ?
         LIMIT 1`,
        [produto_ID]
    );

    return produtos.length > 0;
}

// =====================================================
// CONSULTAR TODAS AS FICHAS
// =====================================================

// Todos os utilizadores autenticados podem consultar
// as fichas e respetivos estados de validação.
router.get('/', async (req, res) => {
    try {
        const [fichas] = await pool.query(`
            SELECT
                f.ficha_ID,
                f.produto_ID,
                p.nome_comum AS produto,
                f.versao,
                f.data_emissao,
                f.data_revisao,
                f.idioma,
                f.fornecedor,
                f.documento,
                f.ambito_aplicacao,
                f.concentracao,
                f.unidade_concentracao,
                f.pureza,
                f.forma_apresentacao,
                f.estado_validacao,
                f.validada_por,
                c.email AS validador_email,
                f.data_validacao,
                f.observacoes_validacao,
                f.url_fonte,
                f.data_consulta,
                f.observacoes_aplicabilidade
            FROM FichaSeguranca f
            INNER JOIN ProdutoQuimico p
                ON f.produto_ID = p.produto_ID
            LEFT JOIN Conta c
                ON f.validada_por = c.conta_ID
            ORDER BY p.nome_comum
        `);

        return res.json(fichas);

    } catch (erro) {
        console.error('Erro ao consultar fichas:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao consultar fichas de segurança.'
        });
    }
});

// =====================================================
// CONSULTAR FICHA DE UM PRODUTO
// =====================================================

router.get('/produto/:id', async (req, res) => {
    try {
        const produto_ID = validarID(req.params.id);

        if (!produto_ID) {
            return res.status(400).json({
                mensagem: 'ID de produto inválido.'
            });
        }

        const [fichas] = await pool.query(`
            SELECT
                f.ficha_ID,
                f.produto_ID,
                f.versao,
                f.data_emissao,
                f.data_revisao,
                f.idioma,
                f.fornecedor,
                f.documento,
                f.ambito_aplicacao,
                f.concentracao,
                f.unidade_concentracao,
                f.pureza,
                f.forma_apresentacao,
                f.estado_validacao,
                f.validada_por,
                c.email AS validador_email,
                f.data_validacao,
                f.observacoes_validacao,
                f.url_fonte,
                f.data_consulta,
                f.observacoes_aplicabilidade
            FROM FichaSeguranca f
            LEFT JOIN Conta c
                ON f.validada_por = c.conta_ID
            WHERE f.produto_ID = ?
            LIMIT 1
        `, [produto_ID]);

        return res.json(fichas);

    } catch (erro) {
        console.error('Erro ao consultar ficha do produto:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao consultar ficha de segurança.'
        });
    }
});

// =====================================================
// REGISTAR FICHA DE SEGURANÇA
// =====================================================

// Apenas o administrador pode registar uma FDS.
// O novo registo começa sempre por_verificar.
router.post('/', autorizarAdmin, async (req, res) => {
    try {
        const validacao = obterCamposFDS(req.body);

        if (validacao.erro) {
            return res.status(400).json({
                mensagem: validacao.erro
            });
        }

        const dados = validacao.dados;

        if (!(await obterProduto(dados.produto_ID))) {
            return res.status(404).json({
                mensagem: 'Produto químico não encontrado.'
            });
        }

        // O ChemSafe mantém uma única FDS atual por produto.
        // Para atualizar uma FDS existente, deve utilizar-se PUT.
        const [existentes] = await pool.query(
            `SELECT ficha_ID
             FROM FichaSeguranca
             WHERE produto_ID = ?
             LIMIT 1`,
            [dados.produto_ID]
        );

        if (existentes.length > 0) {
            return res.status(409).json({
                mensagem: 'Este produto já possui uma ficha de segurança. Atualiza a ficha existente.'
            });
        }

        const [resultado] = await pool.query(`
            INSERT INTO FichaSeguranca
            (
                produto_ID,
                versao,
                data_emissao,
                data_revisao,
                idioma,
                fornecedor,
                documento,
                ambito_aplicacao,
                concentracao,
                unidade_concentracao,
                pureza,
                forma_apresentacao,
                estado_validacao,
                url_fonte,
                data_consulta,
                observacoes_aplicabilidade
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `, [
            dados.produto_ID,
            dados.versao,
            dados.data_emissao,
            dados.data_revisao,
            dados.idioma,
            dados.fornecedor,
            dados.documento,
            dados.ambito_aplicacao,
            dados.concentracao,
            dados.unidade_concentracao,
            dados.pureza,
            dados.forma_apresentacao,
            'por_verificar',
            dados.url_fonte,
            dados.data_consulta,
            dados.observacoes_aplicabilidade
        ]);

        return res.status(201).json({
            mensagem: 'Ficha de segurança registada. Aguarda validação do administrador.',
            ficha_ID: resultado.insertId,
            estado_validacao: 'por_verificar'
        });

    } catch (erro) {
        console.error('Erro ao registar ficha:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao registar ficha de segurança.'
        });
    }
});

// =====================================================
// VALIDAR, REJEITAR OU DEVOLVER PARA VERIFICAÇÃO
// =====================================================

router.patch('/:id/validacao', autorizarAdmin, async (req, res) => {
    try {
        const ficha_ID = validarID(req.params.id);

        if (!ficha_ID) {
            return res.status(400).json({
                mensagem: 'ID de ficha inválido.'
            });
        }

        const estado = typeof req.body?.estado_validacao === 'string'
            ? req.body.estado_validacao.trim()
            : '';

        const observacoes = req.body?.observacoes_validacao
            ? String(req.body.observacoes_validacao).trim()
            : null;

        if (!ESTADOS_VALIDOS.includes(estado)) {
            return res.status(400).json({
                mensagem: 'Estado de validação inválido.'
            });
        }

        const conta_ID = validarID(req.utilizador.conta_ID);

        if (!conta_ID) {
            return res.status(401).json({
                mensagem: 'Não foi possível identificar o administrador.'
            });
        }

        const [resultado] = await pool.query(`
            UPDATE FichaSeguranca
            SET
                estado_validacao = ?,
                validada_por = ?,
                data_validacao = ?,
                observacoes_validacao = ?
            WHERE ficha_ID = ?
        `, [
            estado,
            estado === 'por_verificar' ? null : conta_ID,
            estado === 'por_verificar' ? null : new Date(),
            observacoes,
            ficha_ID
        ]);

        if (resultado.affectedRows === 0) {
            const [existentes] = await pool.query(
                `SELECT ficha_ID
                 FROM FichaSeguranca
                 WHERE ficha_ID = ?`,
                [ficha_ID]
            );

            if (existentes.length === 0) {
                return res.status(404).json({
                    mensagem: 'Ficha de segurança não encontrada.'
                });
            }
        }

        const mensagens = {
            validada: 'Ficha de segurança validada com sucesso.',
            rejeitada: 'Ficha de segurança rejeitada.',
            por_verificar: 'Ficha devolvida ao estado por verificar.'
        };

        return res.json({
            mensagem: mensagens[estado],
            ficha_ID,
            estado_validacao: estado
        });

    } catch (erro) {
        console.error('Erro ao validar ficha:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao atualizar a validação da ficha.'
        });
    }
});

// =====================================================
// ATUALIZAR FICHA EXISTENTE
// =====================================================

// Uma alteração à FDS exige nova validação.
// O estado anterior deixa de ser considerado válido.
router.put('/:id', autorizarAdmin, async (req, res) => {
    try {
        const ficha_ID = validarID(req.params.id);

        if (!ficha_ID) {
            return res.status(400).json({
                mensagem: 'ID de ficha inválido.'
            });
        }

        const validacao = obterCamposFDS(req.body);

        if (validacao.erro) {
            return res.status(400).json({
                mensagem: validacao.erro
            });
        }

        const dados = validacao.dados;

        if (!(await obterProduto(dados.produto_ID))) {
            return res.status(404).json({
                mensagem: 'Produto químico não encontrado.'
            });
        }

        // Confirmar que a ficha existe.
        const [fichas] = await pool.query(
            `SELECT ficha_ID
             FROM FichaSeguranca
             WHERE ficha_ID = ?
             LIMIT 1`,
            [ficha_ID]
        );

        if (fichas.length === 0) {
            return res.status(404).json({
                mensagem: 'Ficha de segurança não encontrada.'
            });
        }

        // Impedir que a atualização crie duas FDS
        // para o mesmo produto.
        const [outrasFichas] = await pool.query(
            `SELECT ficha_ID
             FROM FichaSeguranca
             WHERE produto_ID = ?
               AND ficha_ID <> ?
             LIMIT 1`,
            [
                dados.produto_ID,
                ficha_ID
            ]
        );

        if (outrasFichas.length > 0) {
            return res.status(409).json({
                mensagem: 'O produto já possui outra ficha de segurança.'
            });
        }

        await pool.query(`
            UPDATE FichaSeguranca
            SET
                produto_ID = ?,
                versao = ?,
                data_emissao = ?,
                data_revisao = ?,
                idioma = ?,
                fornecedor = ?,
                documento = ?,
                ambito_aplicacao = ?,
                concentracao = ?,
                unidade_concentracao = ?,
                pureza = ?,
                forma_apresentacao = ?,
                estado_validacao = 'por_verificar',
                validada_por = NULL,
                data_validacao = NULL,
                observacoes_validacao = NULL,
                url_fonte = ?,
                data_consulta = ?,
                observacoes_aplicabilidade = ?
            WHERE ficha_ID = ?
        `, [
            dados.produto_ID,
            dados.versao,
            dados.data_emissao,
            dados.data_revisao,
            dados.idioma,
            dados.fornecedor,
            dados.documento,
            dados.ambito_aplicacao,
            dados.concentracao,
            dados.unidade_concentracao,
            dados.pureza,
            dados.forma_apresentacao,
            dados.url_fonte,
            dados.data_consulta,
            dados.observacoes_aplicabilidade,
            ficha_ID
        ]);

        return res.json({
            mensagem: 'Ficha atualizada. É necessária nova validação do administrador.',
            ficha_ID,
            estado_validacao: 'por_verificar'
        });

    } catch (erro) {
        console.error('Erro ao atualizar ficha:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao atualizar ficha de segurança.'
        });
    }
});

// =====================================================
// ELIMINAR FICHA
// =====================================================

// A eliminação não apaga automaticamente o PDF do disco.
// O documento pode estar a ser utilizado noutro contexto
// ou ser necessário para uma futura importação.
router.delete('/:id', autorizarAdmin, async (req, res) => {
    try {
        const ficha_ID = validarID(req.params.id);

        if (!ficha_ID) {
            return res.status(400).json({
                mensagem: 'ID de ficha inválido.'
            });
        }

        const [resultado] = await pool.query(
            `DELETE FROM FichaSeguranca
             WHERE ficha_ID = ?`,
            [ficha_ID]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Ficha de segurança não encontrada.'
            });
        }

        return res.json({
            mensagem: 'Ficha de segurança eliminada com sucesso.'
        });

    } catch (erro) {
        console.error('Erro ao eliminar ficha:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao eliminar ficha de segurança.'
        });
    }
});

// =====================================================
// ABRIR PDF DA FICHA
// =====================================================

// O utilizador pode abrir o PDF através do ID da ficha.
// O caminho é validado antes de enviar o ficheiro.
router.get('/:id/pdf', async (req, res) => {
    try {
        const ficha_ID = validarID(req.params.id);

        if (!ficha_ID) {
            return res.status(400).json({
                mensagem: 'ID de ficha inválido.'
            });
        }

        const [fichas] = await pool.query(
            `SELECT documento
             FROM FichaSeguranca
             WHERE ficha_ID = ?
             LIMIT 1`,
            [ficha_ID]
        );

        if (fichas.length === 0) {
            return res.status(404).json({
                mensagem: 'Ficha de segurança não encontrada.'
            });
        }

        const documento = fichas[0].documento;

        if (!validarDocumento(documento)) {
            return res.status(403).json({
                mensagem: 'Caminho do documento inválido.'
            });
        }

        const caminhoFicheiro = path.resolve(
            __dirname,
            '../..',
            documento
        );

        if (!fs.existsSync(caminhoFicheiro)) {
            return res.status(404).json({
                mensagem: 'O ficheiro PDF não foi encontrado.'
            });
        }

        return res.sendFile(caminhoFicheiro, {
            headers: {
                'Content-Type': 'application/pdf',
                'Content-Disposition':
                    `inline; filename="${path.basename(caminhoFicheiro)}"`
            }
        });

    } catch (erro) {
        console.error('Erro ao abrir FDS:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao abrir ficha de segurança.'
        });
    }
});

module.exports = router;


const express = require('express');
const path = require('path');
const fs = require('fs');
const ExcelJS = require('exceljs');

const router = express.Router();
const pool = require('../config/database');
const autorizarAdmin = require('../middleware/autorizarAdmin');

const PASTA_ECHA = path.resolve(__dirname, '../../dados/echa');
const FONTE_ECHA = 'ECHA - CLP Annex VI (Harmonised List)';

// Descrições portuguesas para os códigos H que ainda não existem
// na tabela Perigo.
const PERIGOS_CONHECIDOS = {
    H331: {
        classe: 'Toxicidade aguda',
        categoria: 'Categoria 3',
        pictograma: 'GHS06',
        palavra: 'Perigo',
        descricao: 'Tóxico por inalação.'
    },
    H311: {
        classe: 'Toxicidade aguda',
        categoria: 'Categoria 3',
        pictograma: 'GHS06',
        palavra: 'Perigo',
        descricao: 'Tóxico em contacto com a pele.'
    },
    H301: {
        classe: 'Toxicidade aguda',
        categoria: 'Categoria 3',
        pictograma: 'GHS06',
        palavra: 'Perigo',
        descricao: 'Tóxico por ingestão.'
    },
    H370: {
        classe: 'Toxicidade para órgãos-alvo específicos',
        categoria: 'Categoria 1',
        pictograma: 'GHS08',
        palavra: 'Perigo',
        descricao: 'Afeta os órgãos.'
    }
};

function obterTexto(valor) {
    if (valor === null || valor === undefined) return '';

    if (valor instanceof Date) {
        return valor.toISOString().slice(0, 10);
    }

    if (typeof valor === 'object') {
        if (valor.richText) {
            return valor.richText.map(parte => parte.text).join('').trim();
        }

        if (valor.text) return String(valor.text).trim();
        if (valor.result !== undefined) return String(valor.result).trim();
    }

    return String(valor).trim();
}

function normalizarCAS(valor) {
    return obterTexto(valor).replace(/\s/g, '');
}

function converterData(valor) {
    const texto = obterTexto(valor);

    if (!texto || texto === '-') return null;

    const meses = {
        Jan: '01', Feb: '02', Mar: '03', Apr: '04',
        May: '05', Jun: '06', Jul: '07', Aug: '08',
        Sep: '09', Oct: '10', Nov: '11', Dec: '12'
    };

    const correspondencia = texto.match(/^(\d{1,2})-([A-Za-z]{3})-(\d{4})$/);

    if (correspondencia) {
        const [, dia, mes, ano] = correspondencia;

        if (!meses[mes]) return null;

        return `${ano}-${meses[mes]}-${dia.padStart(2, '0')}`;
    }

    return null;
}

function analisarClassificacao(linha) {
    const codigos = linha.match(/\bH\d{3}\b/g) || [];

    const textoClasse = linha
        .replace(/,\s*H\d{3}\b/g, '')
        .trim();

    const correspondencia = textoClasse.match(
        /^(.*?)(?:\s+(\d+[A-Z]?\*?))$/
    );

    return {
        codigos: [...new Set(codigos)],
        classe: correspondencia
            ? correspondencia[1].trim()
            : textoClasse,
        categoria: correspondencia
            ? correspondencia[2].trim()
            : null
    };
}

async function obterPerigo(connection, codigoH, classificacao) {
    const [existentes] = await connection.execute(
        'SELECT perigo_ID FROM Perigo WHERE codigo_H = ?',
        [codigoH]
    );

    if (existentes.length > 0) {
        return existentes[0].perigo_ID;
    }

    const dados = PERIGOS_CONHECIDOS[codigoH];

    // Não inventar descrições para códigos desconhecidos.
    if (!dados) return null;

    const [resultado] = await connection.execute(
        `INSERT INTO Perigo
            (codigo_H, classe_perigo, categoria_perigo,
             pictograma_GHS, palavra_sinal, descricao)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [
            codigoH,
            dados.classe,
            dados.categoria,
            dados.pictograma,
            dados.palavra,
            dados.descricao
        ]
    );

    return resultado.insertId;
}

router.post('/importar', autorizarAdmin, async (req, res) => {
    let connection;

    try {
        const ficheiros = fs.readdirSync(PASTA_ECHA)
            .filter(nome => /^Harmonised_List_.*\.xlsx$/i.test(nome));

        if (ficheiros.length === 0) {
            return res.status(404).json({
                mensagem: 'Não foi encontrado o ficheiro Excel da ECHA.'
            });
        }

        ficheiros.sort((a, b) =>
            fs.statSync(path.join(PASTA_ECHA, b)).mtimeMs -
            fs.statSync(path.join(PASTA_ECHA, a)).mtimeMs
        );

        const caminhoExcel = path.join(PASTA_ECHA, ficheiros[0]);

        const workbook = new ExcelJS.Workbook();
        await workbook.xlsx.readFile(caminhoExcel);

        const worksheet = workbook.getWorksheet('List_results');

        if (!worksheet) {
            return res.status(400).json({
                mensagem: 'A folha List_results não existe no Excel.'
            });
        }

        const cabecalhos = worksheet.getRow(1).values;
        const colunas = {};

        cabecalhos.forEach((valor, indice) => {
            if (indice > 0) {
                colunas[obterTexto(valor)] = indice;
            }
        });

        const obrigatorias = [
            'Substance name',
            'CAS number',
            'Hazard class, category and statement code(s)',
            'ATP',
            'From',
            'To'
        ];

        for (const nome of obrigatorias) {
            if (!colunas[nome]) {
                return res.status(400).json({
                    mensagem: `Coluna obrigatória não encontrada: ${nome}`
                });
            }
        }

        connection = await pool.getConnection();
        await connection.beginTransaction();

        const [produtos] = await connection.execute(
            `SELECT produto_ID, nome_comum, CAS
             FROM ProdutoQuimico
             WHERE CAS IS NOT NULL`
        );

        const produtosPorCAS = new Map();

        for (const produto of produtos) {
            produtosPorCAS.set(
                normalizarCAS(produto.CAS),
                produto
            );
        }

        const dataValidacao = new Date()
            .toISOString()
            .slice(0, 10);

        const resultado = {
            ficheiro: ficheiros[0],
            produtos_correspondentes: 0,
            classificacoes_importadas: 0,
            duplicados_ignorados: 0,
            codigos_nao_reconhecidos: [],
            produtos_sem_classificacao: []
        };

        const produtosEncontrados = new Set();

        for (let numeroLinha = 2; numeroLinha <= worksheet.rowCount; numeroLinha++) {
            const linha = worksheet.getRow(numeroLinha);

            const cas = normalizarCAS(
                linha.getCell(colunas['CAS number']).value
            );

            const produto = produtosPorCAS.get(cas);

            if (!produto) continue;

            const textoPerigos = obterTexto(
                linha.getCell(
                    colunas['Hazard class, category and statement code(s)']
                ).value
            );

            const linhasPerigo = textoPerigos
                .split(/\r?\n/)
                .map(texto => texto.trim())
                .filter(Boolean);

            if (linhasPerigo.length === 0) continue;

            produtosEncontrados.add(produto.produto_ID);

            const ATP = obterTexto(
                linha.getCell(colunas['ATP']).value
            ) || null;

            const dataInicio = converterData(
                linha.getCell(colunas['From']).value
            );

            const dataFim = converterData(
                linha.getCell(colunas['To']).value
            );

            for (const linhaPerigo of linhasPerigo) {
                const classificacao = analisarClassificacao(linhaPerigo);

                for (const codigoH of classificacao.codigos) {
                    const perigoID = await obterPerigo(
                        connection,
                        codigoH,
                        classificacao
                    );

                    if (!perigoID) {
                        resultado.codigos_nao_reconhecidos.push(codigoH);
                        continue;
                    }

                    const [duplicados] = await connection.execute(
                        `SELECT produtoPerigo_ID
                         FROM ProdutoPerigo
                         WHERE produto_ID = ?
                           AND perigo_ID = ?
                           AND tipo_classificacao = 'harmonizada'
                           AND fonte = ?
                           AND ATP <=> ?
                           AND data_inicio <=> ?
                           AND data_fim <=> ?
                         LIMIT 1`,
                        [
                            produto.produto_ID,
                            perigoID,
                            FONTE_ECHA,
                            ATP,
                            dataInicio,
                            dataFim
                        ]
                    );

                    if (duplicados.length > 0) {
                        resultado.duplicados_ignorados++;
                        continue;
                    }

                    await connection.execute(
                        `INSERT INTO ProdutoPerigo
                            (produto_ID, perigo_ID, classe_perigo,
                             categoria_perigo, tipo_classificacao,
                             fonte, ATP, data_inicio, data_fim,
                             data_validacao)
                         VALUES (?, ?, ?, ?, 'harmonizada',
                                 ?, ?, ?, ?, ?)`,
                        [
                            produto.produto_ID,
                            perigoID,
                            classificacao.classe || 'Não indicada',
                            classificacao.categoria,
                            FONTE_ECHA,
                            ATP,
                            dataInicio,
                            dataFim,
                            dataValidacao
                        ]
                    );

                    resultado.classificacoes_importadas++;
                }
            }
        }

        resultado.produtos_correspondentes = produtosEncontrados.size;

        if (resultado.produtos_correspondentes === 0) {
            resultado.produtos_sem_classificacao = produtos.map(p => ({
                produto: p.nome_comum,
                CAS: p.CAS
            }));
        }

        resultado.codigos_nao_reconhecidos = [
            ...new Set(resultado.codigos_nao_reconhecidos)
        ];

        await connection.commit();

        return res.status(200).json({
            mensagem: 'Importação ECHA concluída.',
            resultado
        });

    } catch (erro) {
        if (connection) {
            await connection.rollback();
        }

        console.error('Erro na importação ECHA:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao importar as classificações da ECHA.',
            erro: erro.message
        });

    } finally {
        if (connection) {
            connection.release();
        }
    }
});


const PASTA_SVHC = path.resolve(__dirname, '../../dados/echa/svhc');

const FONTE_SVHC = 'ECHA - Candidate List (SVHC)';

router.post('/svhc/importar', autorizarAdmin, async (req, res) => {
    let connection;

    try {
        const caminhoExcel = path.join(
            PASTA_SVHC,
            'candidate_list.xlsx'
        );

        if (!fs.existsSync(caminhoExcel)) {
            return res.status(404).json({
                mensagem: 'Ficheiro Excel da Candidate List não encontrado.'
            });
        }

        const workbook = new ExcelJS.Workbook();
        await workbook.xlsx.readFile(caminhoExcel);

        const worksheet = workbook.getWorksheet('List_results');

        if (!worksheet) {
            return res.status(400).json({
                mensagem: 'A folha List_results não existe no Excel.'
            });
        }

        const cabecalhos = worksheet.getRow(1).values;
        const colunas = {};

        cabecalhos.forEach((valor, indice) => {
            if (indice > 0) {
                colunas[obterTexto(valor)] = indice;
            }
        });

        const obrigatorias = [
            'Substance name',
            'EC number',
            'CAS number',
            'Date of inclusion',
            'Reason for inclusion',
            'Decision'
        ];

        for (const nome of obrigatorias) {
            if (!colunas[nome]) {
                return res.status(400).json({
                    mensagem: `Coluna obrigatória não encontrada: ${nome}`
                });
            }
        }

        connection = await pool.getConnection();
        await connection.beginTransaction();

        const [produtos] = await connection.execute(
            `SELECT produto_ID, nome_comum, CAS
             FROM ProdutoQuimico
             WHERE CAS IS NOT NULL`
        );

        const produtosPorCAS = new Map();

        for (const produto of produtos) {
            produtosPorCAS.set(normalizarCAS(produto.CAS), produto);
        }

        const resultado = {
            substancias_analisadas: 0,
            produtos_correspondentes: 0,
            registos_importados: 0,
            duplicados_ignorados: 0,
            sem_correspondencia: []
        };

        const produtosEncontrados = new Set();

        const dataValidacao = new Date()
            .toISOString()
            .slice(0, 10);

        for (let numeroLinha = 2; numeroLinha <= worksheet.rowCount; numeroLinha++) {
            const linha = worksheet.getRow(numeroLinha);

            const nome = obterTexto(
                linha.getCell(colunas['Substance name']).value
            );

            if (!nome) continue;

            resultado.substancias_analisadas++;

            const cas = normalizarCAS(
                linha.getCell(colunas['CAS number']).value
            );

            // Sem CAS não é possível fazer uma associação automática segura.
            if (!cas || cas === '-') continue;

            const produto = produtosPorCAS.get(cas);

            if (!produto) continue;

            produtosEncontrados.add(produto.produto_ID);

            const numeroEC = obterTexto(
                linha.getCell(colunas['EC number']).value
            );

            const dataInclusao = converterData(
                linha.getCell(colunas['Date of inclusion']).value
            );

            const motivo = obterTexto(
                linha.getCell(colunas['Reason for inclusion']).value
            );

            const decisao = obterTexto(
                linha.getCell(colunas['Decision']).value
            );

            const [duplicados] = await connection.execute(
                `SELECT produtoSVHC_ID
                 FROM ProdutoSVHC
                 WHERE produto_ID = ?
                   AND nome_substancia = ?
                 LIMIT 1`,
                [produto.produto_ID, nome]
            );

            if (duplicados.length > 0) {
                resultado.duplicados_ignorados++;
                continue;
            }

            await connection.execute(
                `INSERT INTO ProdutoSVHC
                    (produto_ID, nome_substancia, numero_EC, CAS,
                     data_inclusao, motivo_inclusao, decisao_url,
                     fonte, data_validacao)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                [
                    produto.produto_ID,
                    nome,
                    numeroEC && numeroEC !== '-' ? numeroEC : null,
                    cas,
                    dataInclusao,
                    motivo || null,
                    decisao && decisao !== '-' ? decisao : null,
                    FONTE_SVHC,
                    dataValidacao
                ]
            );

            resultado.registos_importados++;
        }

        resultado.produtos_correspondentes = produtosEncontrados.size;

        await connection.commit();

        return res.status(200).json({
            mensagem: 'Importação SVHC concluída.',
            resultado
        });

    } catch (erro) {
        if (connection) {
            await connection.rollback();
        }

        console.error('Erro na importação SVHC:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao importar a Candidate List.',
            erro: erro.message
        });

    } finally {
        if (connection) {
            connection.release();
        }
    }
});


const PASTA_ANEXO_XIV = path.resolve(
    __dirname,
    '../../dados/echa/anexo_xiv'
);

const FONTE_ANEXO_XIV = 'ECHA - REACH Annex XIV (Authorisation List)';

router.post('/anexo-xiv/importar', autorizarAdmin, async (req, res) => {
    let connection;

    try {
        const caminhoExcel = path.join(
            PASTA_ANEXO_XIV,
            'authorisation_list.xlsx'
        );

        if (!fs.existsSync(caminhoExcel)) {
            return res.status(404).json({
                mensagem: 'Ficheiro Excel do Anexo XIV não encontrado.'
            });
        }

        const workbook = new ExcelJS.Workbook();
        await workbook.xlsx.readFile(caminhoExcel);

        const worksheet = workbook.getWorksheet('List_results');

        if (!worksheet) {
            return res.status(400).json({
                mensagem: 'A folha List_results não existe no Excel.'
            });
        }

        const cabecalhos = worksheet.getRow(1).values;
        const colunas = {};

        cabecalhos.forEach((valor, indice) => {
            if (indice > 0) {
                colunas[obterTexto(valor)] = indice;
            }
        });

        const obrigatorias = [
            'Substance name',
            'Description',
            'EC number',
            'CAS number',
            'Entry number',
            'Latest application date',
            'Sunset date',
            'Reason for inclusion'
        ];

        for (const nome of obrigatorias) {
            if (!colunas[nome]) {
                return res.status(400).json({
                    mensagem: `Coluna obrigatória não encontrada: ${nome}`
                });
            }
        }

        connection = await pool.getConnection();
        await connection.beginTransaction();

        const [produtos] = await connection.execute(
            `SELECT produto_ID, nome_comum, CAS
             FROM ProdutoQuimico
             WHERE CAS IS NOT NULL`
        );

        const produtosPorCAS = new Map();

        for (const produto of produtos) {
            produtosPorCAS.set(normalizarCAS(produto.CAS), produto);
        }

        const resultado = {
            entradas_analisadas: 0,
            produtos_correspondentes: 0,
            registos_importados: 0,
            duplicados_ignorados: 0
        };

        const produtosEncontrados = new Set();

        const dataValidacao = new Date()
            .toISOString()
            .slice(0, 10);

        for (
            let numeroLinha = 2;
            numeroLinha <= worksheet.rowCount;
            numeroLinha++
        ) {
            const linha = worksheet.getRow(numeroLinha);

            const nome = obterTexto(
                linha.getCell(colunas['Substance name']).value
            );

            if (!nome) continue;

            resultado.entradas_analisadas++;

            const cas = normalizarCAS(
                linha.getCell(colunas['CAS number']).value
            );

            // Entradas sem CAS não podem ser associadas automaticamente.
            if (!cas || cas === '-') continue;

            const produto = produtosPorCAS.get(cas);

            if (!produto) continue;

            produtosEncontrados.add(produto.produto_ID);

            const descricao = obterTexto(
                linha.getCell(colunas['Description']).value
            );

            const numeroEC = obterTexto(
                linha.getCell(colunas['EC number']).value
            );

            const numeroEntrada = obterTexto(
                linha.getCell(colunas['Entry number']).value
            );

            const ultimaData = converterData(
                linha.getCell(
                    colunas['Latest application date']
                ).value
            );

            const dataSunset = converterData(
                linha.getCell(colunas['Sunset date']).value
            );

            const motivo = obterTexto(
                linha.getCell(colunas['Reason for inclusion']).value
            );

            const [duplicados] = await connection.execute(
                `SELECT produtoAutorizacao_ID
                 FROM ProdutoAutorizacao
                 WHERE produto_ID = ?
                   AND numero_entrada = ?
                 LIMIT 1`,
                [produto.produto_ID, numeroEntrada]
            );

            if (duplicados.length > 0) {
                resultado.duplicados_ignorados++;
                continue;
            }

            await connection.execute(
                `INSERT INTO ProdutoAutorizacao
                    (produto_ID, nome_substancia, descricao,
                     numero_EC, CAS, numero_entrada,
                     ultima_data_pedido, data_sunset,
                     motivo_inclusao, fonte, data_validacao)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                [
                    produto.produto_ID,
                    nome,
                    descricao && descricao !== '-' ? descricao : null,
                    numeroEC && numeroEC !== '-' ? numeroEC : null,
                    cas,
                    numeroEntrada,
                    ultimaData,
                    dataSunset,
                    motivo || null,
                    FONTE_ANEXO_XIV,
                    dataValidacao
                ]
            );

            resultado.registos_importados++;
        }

        resultado.produtos_correspondentes = produtosEncontrados.size;

        await connection.commit();

        return res.status(200).json({
            mensagem: 'Importação do Anexo XIV concluída.',
            resultado
        });

    } catch (erro) {
        if (connection) {
            await connection.rollback();
        }

        console.error('Erro na importação do Anexo XIV:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao importar o Anexo XIV.',
            erro: erro.message
        });

    } finally {
        if (connection) {
            connection.release();
        }
    }
});


const PASTA_ANEXO_XVII = path.resolve(
    __dirname,
    '../../dados/echa/anexo_xvii'
);

const FONTE_ANEXO_XVII = 'ECHA - REACH Annex XVII (Restriction List)';

router.post('/anexo-xvii/importar', autorizarAdmin, async (req, res) => {
    let connection;

    try {
        const caminhoExcel = path.join(
            PASTA_ANEXO_XVII,
            'restriction_list.xlsx'
        );

        if (!fs.existsSync(caminhoExcel)) {
            return res.status(404).json({
                mensagem: 'Ficheiro Excel do Anexo XVII não encontrado.'
            });
        }

        const workbook = new ExcelJS.Workbook();
        await workbook.xlsx.readFile(caminhoExcel);

        const worksheet = workbook.getWorksheet('List_results');

        if (!worksheet) {
            return res.status(400).json({
                mensagem: 'A folha List_results não existe no Excel.'
            });
        }

        const cabecalhos = worksheet.getRow(1).values;
        const colunas = {};

        cabecalhos.forEach((valor, indice) => {
            if (indice > 0) {
                colunas[obterTexto(valor)] = indice;
            }
        });

        const obrigatorias = [
            'Substance name',
            'Description',
            'EC number',
            'CAS number',
            'Entry number',
            'Conditions'
        ];

        for (const nome of obrigatorias) {
            if (!colunas[nome]) {
                return res.status(400).json({
                    mensagem: `Coluna obrigatória não encontrada: ${nome}`
                });
            }
        }

        connection = await pool.getConnection();
        await connection.beginTransaction();

        const [produtos] = await connection.execute(
            `SELECT produto_ID, nome_comum, CAS
             FROM ProdutoQuimico
             WHERE CAS IS NOT NULL`
        );

        const produtosPorCAS = new Map();

        for (const produto of produtos) {
            produtosPorCAS.set(normalizarCAS(produto.CAS), produto);
        }

        const resultado = {
            entradas_analisadas: 0,
            produtos_correspondentes: 0,
            registos_importados: 0,
            duplicados_ignorados: 0
        };

        const produtosEncontrados = new Set();

        const dataValidacao = new Date()
            .toISOString()
            .slice(0, 10);

        for (
            let numeroLinha = 2;
            numeroLinha <= worksheet.rowCount;
            numeroLinha++
        ) {
            const linha = worksheet.getRow(numeroLinha);

            const nome = obterTexto(
                linha.getCell(colunas['Substance name']).value
            );

            if (!nome) continue;

            resultado.entradas_analisadas++;

            const cas = normalizarCAS(
                linha.getCell(colunas['CAS number']).value
            );

            // Entradas sem CAS não podem ser associadas automaticamente.
            if (!cas || cas === '-') continue;

            const produto = produtosPorCAS.get(cas);

            if (!produto) continue;

            produtosEncontrados.add(produto.produto_ID);

            const descricao = obterTexto(
                linha.getCell(colunas['Description']).value
            );

            const numeroEC = obterTexto(
                linha.getCell(colunas['EC number']).value
            );

            const numeroEntrada = obterTexto(
                linha.getCell(colunas['Entry number']).value
            );

            const condicoesURL = obterTexto(
                linha.getCell(colunas['Conditions']).value
            );

            if (!numeroEntrada) continue;

            const [duplicados] = await connection.execute(
                `SELECT produtoRestricao_ID
                 FROM ProdutoRestricao
                 WHERE produto_ID = ?
                   AND numero_entrada = ?
                 LIMIT 1`,
                [produto.produto_ID, numeroEntrada]
            );

            if (duplicados.length > 0) {
                resultado.duplicados_ignorados++;
                continue;
            }

            await connection.execute(
                `INSERT INTO ProdutoRestricao
                    (produto_ID, nome_substancia, descricao,
                     numero_EC, CAS, numero_entrada,
                     condicoes_url, fonte, data_validacao)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                [
                    produto.produto_ID,
                    nome,
                    descricao && descricao !== '-' ? descricao : null,
                    numeroEC && numeroEC !== '-' ? numeroEC : null,
                    cas,
                    numeroEntrada,
                    condicoesURL && condicoesURL !== '-'
                        ? condicoesURL
                        : null,
                    FONTE_ANEXO_XVII,
                    dataValidacao
                ]
            );

            resultado.registos_importados++;
        }

        resultado.produtos_correspondentes = produtosEncontrados.size;

        await connection.commit();

        return res.status(200).json({
            mensagem: 'Importação do Anexo XVII concluída.',
            resultado
        });

    } catch (erro) {
        if (connection) {
            await connection.rollback();
        }

        console.error('Erro na importação do Anexo XVII:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao importar o Anexo XVII.',
            erro: erro.message
        });

    } finally {
        if (connection) {
            connection.release();
        }
    }
});

module.exports = router;
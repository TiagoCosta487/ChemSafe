
const express = require('express');
const fs = require('fs');
const path = require('path');
const pool = require('../config/database');
const autorizarAdmin = require('../middleware/autorizarAdmin');

const router = express.Router();

const FICHEIRO_CAMEO = path.resolve(
    __dirname,
    '../../dados/cameo/Cameo_reactivity.csv'
);

const FONTE_CAMEO = 'CAMEO Chemicals (NOAA) - Compatibility Chart CSV';

// =====================================================
// LEITOR DE CSV
// =====================================================

function lerLinhaCSV(linha) {
    const campos = [];
    let campo = '';
    let dentroDeAspas = false;

    for (let i = 0; i < linha.length; i++) {
        const caractere = linha[i];

        if (caractere === '"') {
            if (dentroDeAspas && linha[i + 1] === '"') {
                campo += '"';
                i++;
            } else {
                dentroDeAspas = !dentroDeAspas;
            }
        } else if (caractere === ',' && !dentroDeAspas) {
            campos.push(campo.trim());
            campo = '';
        } else {
            campo += caractere;
        }
    }

    campos.push(campo.trim());
    return campos;
}

function normalizar(texto) {
    return String(texto || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/\s+/g, ' ')
        .trim();
}

function obterLinhasSecao(linhas, titulo) {
    const inicio = linhas.findIndex(linha => linha.trim() === titulo);

    if (inicio === -1) {
        throw new Error(`Não foi encontrada a secção "${titulo}" no CSV.`);
    }

    const resultado = [];

    for (let i = inicio + 1; i < linhas.length; i++) {
        const linha = linhas[i].trim();

        if (
            linha === '' ||
            linha.startsWith('Compatibility Chart:') ||
            linha.startsWith('Key to ')
        ) {
            break;
        }

        resultado.push(lerLinhaCSV(linha));
    }

    return resultado;
}

// =====================================================
// TRADUÇÃO DAS DESCRIÇÕES CAMEO
// =====================================================

function traduzirPerigo(descricao) {
    const traducoes = {
        'Explosive': 'Os produtos da reação podem ser explosivos ou sensíveis a choque ou fricção.',
        'Unstable when heated': 'Os produtos da reação podem ser instáveis quando aquecidos.',
        'Flammable': 'Os produtos da reação podem ser inflamáveis.',
        'Generates gas': 'Pode ocorrer libertação de produtos gasosos e pressurização.',
        'Generates heat': 'Reação exotérmica à temperatura ambiente (liberta calor).',
        'Corrosive': 'Os produtos da reação podem ser corrosivos.',
        'Intense or explosive reaction': 'A reação pode ser particularmente intensa, violenta ou explosiva.',
        'Toxic': 'Os produtos da reação podem ser tóxicos.'
    };

    return traducoes[descricao] || descricao;
}

function traduzirGas(gas) {
    const traducoes = {
        'H2': 'hidrogénio',
        'Hydrogen': 'hidrogénio',
        'Acid Fumes': 'vapores ácidos',
        'Base Fumes': 'vapores básicos'
    };

    return traducoes[gas] || gas;
}

// =====================================================
// INTERPRETAÇÃO DO FICHEIRO CAMEO
// =====================================================

function interpretarCSV(conteudo) {
    const linhas = conteudo.replace(/^\uFEFF/, '').split(/\r?\n/);

    const resumo = obterLinhasSecao(
        linhas,
        'Compatibility Chart: Summary'
    );

    const gases = obterLinhasSecao(
        linhas,
        'Compatibility Chart: Gas Products'
    );

    const codigos = obterLinhasSecao(
        linhas,
        'Compatibility Chart: Hazard Codes'
    );

    const pares = new Map();

    // Ler o resumo das classificações
    for (const campos of resumo) {
        const correspondencia = campos[0].match(/^(\d+)\.\s*(.+)$/);

        if (!correspondencia) continue;

        const numeroLinha = Number(correspondencia[1]);
        const nomeLinha = correspondencia[2];

        for (let coluna = 1; coluna < numeroLinha; coluna++) {
            const classificacao = campos[coluna] || '';
            const chave = `${coluna}-${numeroLinha}`;

            if (!classificacao) continue;

            pares.set(chave, {
                numeroA: coluna,
                numeroB: numeroLinha,
                nomeA: '',
                nomeB: nomeLinha,
                classificacao,
                gases: '',
                codigos: ''
            });
        }
    }

    // Ler os gases associados a cada par
    for (const campos of gases) {
        const correspondencia = campos[0].match(/^(\d+)\.\s*(.+)$/);

        if (!correspondencia) continue;

        const numeroLinha = Number(correspondencia[1]);

        for (let coluna = 1; coluna < numeroLinha; coluna++) {
            const chave = `${coluna}-${numeroLinha}`;
            const par = pares.get(chave);

            if (par && campos[coluna]) {
                par.gases = campos[coluna];
            }
        }
    }

    // Ler os códigos de perigo associados a cada par
    for (const campos of codigos) {
        if (!/^\d+$/.test(campos[0] || '')) continue;

        const numeroLinha = Number(campos[0]);

        for (let coluna = 1; coluna < numeroLinha; coluna++) {
            const chave = `${coluna}-${numeroLinha}`;
            const par = pares.get(chave);

            if (par && campos[coluna + 1]) {
                par.codigos = campos[coluna + 1];
            }
        }
    }

    return Array.from(pares.values());
}

// =====================================================
// IMPORTAÇÃO DO CHART CAMEO
// =====================================================

router.post('/importar', autorizarAdmin, async (req, res) => {
    let ligacao;

    try {
        if (!fs.existsSync(FICHEIRO_CAMEO)) {
            return res.status(404).json({
                erro: 'O ficheiro Cameo_reactivity.csv não foi encontrado.'
            });
        }

        const conteudo = fs.readFileSync(FICHEIRO_CAMEO, 'utf8');
        const pares = interpretarCSV(conteudo);

        // Correspondência entre os nomes CAMEO e os produtos ChemSafe
        const nomesProdutos = {
            'ACETONE': 'Acetona',
            'ETHANOL': 'Etanol',
            'SODIUM HYDROXIDE SOLUTION': 'Hidroxido de sodio',
            'METHANOL': 'Metanol',
            'HYDROCHLORIC ACID, SOLUTION': 'Hydrochloric acid'
        };

        const [produtos] = await pool.query(
            'SELECT produto_ID, nome_comum FROM ProdutoQuimico'
        );

        const produtosPorNome = new Map(
            produtos.map(produto => [
                normalizar(produto.nome_comum),
                produto.produto_ID
            ])
        );

        const idsCameo = {};

        for (const [nomeCameo, nomeProduto] of Object.entries(nomesProdutos)) {
            const produtoID = produtosPorNome.get(normalizar(nomeProduto));

            if (produtoID) {
                idsCameo[nomeCameo] = produtoID;
            }
        }

        ligacao = await pool.getConnection();
        await ligacao.beginTransaction();

        let analisados = 0;
        let incompatibilidades = 0;
        let precaucoes = 0;
        let compatibilidadesIgnoradas = 0;
        let inseridos = 0;
        let atualizados = 0;

        const produtosEmFalta = new Set();

        for (const par of pares) {
            analisados++;

            const nomeA = Object.keys(nomesProdutos).find(
                nome => normalizar(nome) === normalizar(
                    nomeCameoPorNumero(par.numeroA)
                )
            );

            const nomeB = Object.keys(nomesProdutos).find(
                nome => normalizar(nome) === normalizar(
                    nomeCameoPorNumero(par.numeroB)
                )
            );

            if (!nomeA || !nomeB) continue;

            const produtoA_ID = idsCameo[nomeA];
            const produtoB_ID = idsCameo[nomeB];

            if (!produtoA_ID) produtosEmFalta.add(nomesProdutos[nomeA]);
            if (!produtoB_ID) produtosEmFalta.add(nomesProdutos[nomeB]);

            if (!produtoA_ID || !produtoB_ID) continue;

            const classificacao = par.classificacao.trim();

            if (classificacao.startsWith('Compatible:')) {
                compatibilidadesIgnoradas++;
                continue;
            }

            const incompatível = classificacao.startsWith('Incompatible:');
            const cautela = classificacao.startsWith('Caution:');

            if (!incompatível && !cautela) continue;

            if (incompatível) incompatibilidades++;
            if (cautela) precaucoes++;

            const detalhesIngles = classificacao
                .replace(/^(Incompatible|Caution):\s*/, '')
                .split(',')
                .map(item => item.trim())
                .filter(Boolean);

            const detalhes = detalhesIngles.map(traduzirPerigo);

            const partesMotivo = [
                `Classificação CAMEO: ${incompatível ? 'Incompatible' : 'Caution'}.`,
                ...detalhes
            ];

            if (par.codigos) {
                partesMotivo.push(`Códigos de perigo CAMEO: ${par.codigos}.`);
            }

            if (par.gases) {
                const gasesTraduzidos = par.gases
                    .split(',')
                    .map(gas => traduzirGas(gas.trim()));

                partesMotivo.push(
                    `Gases possíveis: ${gasesTraduzidos.join(', ')}.`
                );
            }

            if (
                nomeA === 'SODIUM HYDROXIDE SOLUTION' ||
                nomeB === 'SODIUM HYDROXIDE SOLUTION'
            ) {
                partesMotivo.push(
                    'Nota: a informação CAMEO refere-se a solução de hidróxido de sódio, não necessariamente ao sólido.'
                );
            }

            if (
                nomeA === 'HYDROCHLORIC ACID, SOLUTION' ||
                nomeB === 'HYDROCHLORIC ACID, SOLUTION'
            ) {
                partesMotivo.push(
                    'Nota: a informação CAMEO refere-se a solução aquosa de ácido clorídrico.'
                );
            }

            const motivo = partesMotivo.join(' ');
            const dataValidacao = new Date().toISOString().slice(0, 10);

            // Verificar se já existe um registo CAMEO para este par
             const [existentes] = await ligacao.query(
                   `SELECT incompatibilidade_ID
                    FROM Incompatibilidade
                    WHERE (
                           (produto_A_ID = ? AND produto_B_ID = ?)
                            OR
                           (produto_A_ID = ? AND produto_B_ID = ?)
                          )
                    AND fonte = ?
             LIMIT 1`,
            [
                produtoA_ID,
                produtoB_ID,
                produtoB_ID,
                produtoA_ID,
                FONTE_CAMEO
            ]
        );

            if (existentes.length > 0) {
                await ligacao.query(
                    `UPDATE Incompatibilidade
                     SET motivo = ?, fonte = ?, data_validacao = ?
                     WHERE incompatibilidade_ID = ?`,
                    [
                        motivo,
                        FONTE_CAMEO,
                        dataValidacao,
                        existentes[0].incompatibilidade_ID
                    ]
                );

                atualizados++;
            } else {
                await ligacao.query(
                    `INSERT INTO Incompatibilidade
                     (produto_A_ID, produto_B_ID, motivo, fonte, data_validacao)
                     VALUES (?, ?, ?, ?, ?)`,
                    [
                        produtoA_ID,
                        produtoB_ID,
                        motivo,
                        FONTE_CAMEO,
                        dataValidacao
                    ]
                );

                inseridos++;
            }
        }

        await ligacao.commit();

        res.json({
            mensagem: 'Importação CAMEO concluída.',
            resultado: {
                pares_analisados: analisados,
                incompatibilidades: incompatibilidades,
                precaucoes: precaucoes,
                compatibilidades_ignoradas: compatibilidadesIgnoradas,
                registos_inseridos: inseridos,
                registos_atualizados: atualizados,
                produtos_nao_encontrados: Array.from(produtosEmFalta)
            }
        });

    } catch (erro) {
        if (ligacao) {
            await ligacao.rollback();
        }

        console.error('Erro na importação CAMEO:', erro);

        res.status(500).json({
            erro: 'Ocorreu um erro durante a importação CAMEO.',
            detalhe: erro.message
        });

    } finally {
        if (ligacao) {
            ligacao.release();
        }
    }
});

// Devolve o nome CAMEO correspondente ao número do produto no chart
function nomeCameoPorNumero(numero) {
    const nomes = {
        1: 'ACETONE',
        2: 'ETHANOL',
        3: 'SODIUM HYDROXIDE SOLUTION',
        4: 'METHANOL',
        5: 'HYDROCHLORIC ACID, SOLUTION'
    };

    return nomes[numero] || '';
}

module.exports = router;
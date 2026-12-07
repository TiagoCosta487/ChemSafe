
const express = require('express');
const pool = require('../config/database');
const autorizarAdmin = require('../middleware/autorizarAdmin');

const router = express.Router();

const BASE_NIST = 'https://webbook.nist.gov/cgi/cbook.cgi';
const USER_AGENT = 'ChemSafe/1.0 (academic project)';

const SECOES = {
    1: 'Gas phase thermochemistry',
    2: 'Condensed phase thermochemistry',
    4: 'Phase change data'
};

// -----------------------------------------------------
// FUNCOES AUXILIARES
// -----------------------------------------------------

function descodificarHTML(texto = '') {
    return String(texto)
        .replace(/&plusmn;/gi, '±')
        .replace(/&deg;/gi, '°')
        .replace(/&nbsp;/gi, ' ')
        .replace(/&alpha;/gi, 'α')
        .replace(/&beta;/gi, 'β')
        .replace(/&Delta;/gi, 'Δ')
        .replace(/&rho;/gi, 'ρ')
        .replace(/&gamma;/gi, 'γ')
        .replace(/&amp;/gi, '&')
        .replace(/&lt;/gi, '<')
        .replace(/&gt;/gi, '>')
        .replace(/&quot;/gi, '"')
        .replace(/&#39;|&apos;/gi, "'")
        .replace(/&#(\d+);/g, (_, n) =>
            String.fromCodePoint(Number(n))
        )
        .replace(/&#x([0-9a-f]+);/gi, (_, n) =>
            String.fromCodePoint(parseInt(n, 16))
        )
        .replace(/\s+/g, ' ')
        .trim();
}

function textoHTML(html = '') {
    return descodificarHTML(
        String(html)
            .replace(/<script[\s\S]*?<\/script>/gi, ' ')
            .replace(/<style[\s\S]*?<\/style>/gi, ' ')
            .replace(/<br\s*\/?>/gi, ' ')
            .replace(/<\/p>/gi, ' ')
            .replace(/<[^>]+>/g, ' ')
    );
}

function obterCampoLista(html, rotulo) {
    const escapado = rotulo.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    const regex = new RegExp(
        `<li[^>]*>\\s*<strong>\\s*${escapado}\\s*:?\\s*<\\/strong>([\\s\\S]*?)<\\/li>`,
        'i'
    );

    const resultado = html.match(regex);

    return resultado ? textoHTML(resultado[1]) : null;
}

function obterValorNumerico(texto) {
    if (!texto) return null;

    const resultado = String(texto)
        .replace(/,/g, '')
        .match(/[-+]?\d*\.?\d+(?:[eE][-+]?\d+)?/);

    return resultado ? Number(resultado[0]) : null;
}

function obterAtributo(html, nome) {
    const regex = new RegExp(
        `${nome}\\s*=\\s*["']([^"']*)["']`,
        'i'
    );

    return html.match(regex)?.[1] || null;
}

function obterReferencia(linha, referencias) {
    const ids = [
        ...linha.matchAll(/href=["']#(ref-[^"']+)["']/gi)
    ].map(match => match[1]);

    if (ids.length === 0) {
        return null;
    }

    return ids
        .map(id => referencias[id] || id)
        .join(' | ');
}

function extrairReferencias(html) {
    const referencias = {};

    const regex = /<span\b[^>]*id=["'](ref-[^"']+)["'][^>]*>([\s\S]*?)<\/span>/gi;

    let resultado;

    while ((resultado = regex.exec(html)) !== null) {
        const id = resultado[1];
        const citacao = textoHTML(resultado[2]);

        if (citacao) {
            referencias[id] = citacao;
        }
    }

    return referencias;
}

function extrairCelulas(linha) {
    return [
        ...linha.matchAll(/<td\b([^>]*)>([\s\S]*?)<\/td>/gi)
    ].map(match => ({
        html: match[2],
        texto: textoHTML(match[2]),
        atributos: match[1]
    }));
}

function extrairCabecalhos(tabela) {
    return [
        ...tabela.matchAll(/<th\b[^>]*>([\s\S]*?)<\/th>/gi)
    ].map(match => textoHTML(match[1]));
}

function adicionarPropriedade(lista, dados) {
    if (
        !dados.propriedade ||
        dados.valor === null ||
        dados.valor === undefined ||
        String(dados.valor).trim() === ''
    ) {
        return;
    }

    lista.push({
        secao: dados.secao,
        propriedade: String(dados.propriedade).trim(),
        valor: String(dados.valor).trim(),
        unidade: dados.unidade || null,
        fase: dados.fase || null,
        condicoes: dados.condicoes || null,
        metodo: dados.metodo || null,
        referencia: dados.referencia || null,
        comentario: dados.comentario || null
    });
}

// -----------------------------------------------------
// TABELAS DE UMA DIMENSAO
// Quantity | Value | Units | Method | Reference | Comment
// -----------------------------------------------------

function extrairTabelaUnidimensional(
    tabela,
    secao,
    referencias,
    propriedades
) {
    const linhas = tabela.match(/<tr\b[^>]*>[\s\S]*?<\/tr>/gi) || [];

    for (const linha of linhas) {
        const celulas = extrairCelulas(linha);

        if (celulas.length < 6) continue;

        // Algumas tabelas repetem os seis campos na mesma linha.
        for (let i = 0; i + 5 < celulas.length; i += 6) {
            const grupo = celulas.slice(i, i + 6);

            const propriedade = grupo[0].texto;
            const valor = grupo[1].texto;
            const unidade = grupo[2].texto;
            const metodo = grupo[3].texto;
            const referencia = obterReferencia(
                grupo.map(c => c.html).join(' '),
                referencias
            );

            const comentario = grupo[5].texto;

            if (!propriedade || !valor) continue;

            const classe = obterAtributo(linha, 'class') || '';

            const condicoes = classe.includes('exp')
                ? 'Registo experimental individual'
                : null;

            adicionarPropriedade(propriedades, {
                secao,
                propriedade,
                valor,
                unidade,
                metodo,
                referencia,
                comentario,
                condicoes
            });
        }
    }
}

// -----------------------------------------------------
// TABELAS DE CAPACIDADE CALORIFICA
// -----------------------------------------------------

function extrairTabelaCapacidade(
    tabela,
    titulo,
    secao,
    referencias,
    propriedades
) {
    const linhas = tabela.match(/<tr\b[^>]*>[\s\S]*?<\/tr>/gi) || [];

    let referenciaHerdada = null;
    let comentarioHerdado = null;

    const cabecalhos = extrairCabecalhos(tabela);

    const unidade = cabecalhos[0]
        ?.match(/\(([^)]+)\)/)?.[1] || null;

    for (const linha of linhas) {
        const celulas = extrairCelulas(linha);

        if (celulas.length < 2) continue;

        const valor = celulas[0].texto;
        const temperatura = celulas[1].texto;

        if (
            !valor ||
            obterValorNumerico(valor) === null ||
            !temperatura
        ) {
            continue;
        }

        const referenciaLinha = obterReferencia(
            linha,
            referencias
        );

        if (referenciaLinha) {
            referenciaHerdada = referenciaLinha;
        }

        const comentarioLinha = celulas[3]?.texto || null;

        if (comentarioLinha) {
            comentarioHerdado = comentarioLinha;
        }

        adicionarPropriedade(propriedades, {
            secao,
            propriedade: titulo,
            valor,
            unidade,
            fase: secao.includes('Gas') ? 'Gasosa' : 'Condensada',
            condicoes: `Temperatura: ${temperatura}`,
            referencia: referenciaLinha || referenciaHerdada,
            comentario: comentarioLinha || comentarioHerdado
        });
    }
}

// -----------------------------------------------------
// TABELAS DE PARAMETROS E MUDANCAS DE FASE
// -----------------------------------------------------


function extrairTabelaEspecializada(
    tabela,
    titulo,
    secao,
    referencias,
    propriedades
) {
    const linhasHTML = [
        ...tabela.matchAll(/<tr\b[^>]*>[\s\S]*?<\/tr>/gi)
    ];

    // Lê células TH e TD, preservando a sua posição e tipo.
    function lerCelulas(linha) {
        return [
            ...linha.matchAll(
                /<(th|td)\b[^>]*>([\s\S]*?)<\/\1>/gi
            )
        ].map(match => ({
            tipo: match[1].toLowerCase(),
            html: match[2],
            texto: textoHTML(match[2])
        }));
    }

    const linhas = linhasHTML.map(match => ({
        html: match[0],
        celulas: lerCelulas(match[0])
    }));

    // Identifica a linha que contém os cabeçalhos das colunas.
    const indiceCabecalho = linhas.findIndex(linha =>
        linha.celulas.length > 1 &&
        linha.celulas.every(celula => celula.tipo === 'th')
    );

    const cabecalhos = indiceCabecalho >= 0
        ? linhas[indiceCabecalho].celulas.map(celula => celula.texto)
        : [];

    function obterUnidade(cabecalho) {
        return cabecalho.match(/\(([^)]+)\)/)?.[1] || null;
    }

    function obterValor(celulas, indice) {
        return celulas[indice]?.texto?.trim() || null;
    }

    function obterReferenciaLinha(linha, celulas, indiceReferencia) {
        return (
            obterValor(celulas, indiceReferencia) ||
            obterReferencia(linha.html, referencias) ||
            null
        );
    }

    // -------------------------------------------------
    // FORMATO 1: TABELAS COM COLUNAS E CABEÇALHOS
    // -------------------------------------------------

    if (indiceCabecalho >= 0) {
        const dados = linhas.slice(indiceCabecalho + 1);

        const indiceTemperatura = cabecalhos.findIndex(
            cabecalho => /Temperature/i.test(cabecalho)
        );

        const indiceReferencia = cabecalhos.findIndex(
            cabecalho => /Reference/i.test(cabecalho)
        );

        const indiceComentario = cabecalhos.findIndex(
            cabecalho => /Comment/i.test(cabecalho)
        );

        const indiceMetodo = cabecalhos.findIndex(
            cabecalho => /Method/i.test(cabecalho)
        );

        // Antoine: temperatura + coeficientes A, B e C.
        const tabelaAntoine =
            /Antoine/i.test(titulo) ||
            (
                indiceTemperatura === 0 &&
                cabecalhos.some(c => /^A$/i.test(c)) &&
                cabecalhos.some(c => /^B$/i.test(c))
            );

        for (const linha of dados) {
            const celulas = linha.celulas;

            if (celulas.length < cabecalhos.length) continue;

            const valorTemperatura = obterValor(
                celulas,
                indiceTemperatura
            );

            const referencia = obterReferenciaLinha(
                linha,
                celulas,
                indiceReferencia
            );

            const comentario = obterValor(
                celulas,
                indiceComentario
            );

            const metodo = obterValor(
                celulas,
                indiceMetodo
            );

            // -----------------------------------------
            // TABELA DE PARÂMETROS DE ANTOINE
            // -----------------------------------------

            if (tabelaAntoine) {
                for (let i = 0; i < cabecalhos.length; i++) {
                    const cabecalho = cabecalhos[i];

                    if (
                        /Temperature|Reference|Comment/i.test(cabecalho)
                    ) {
                        continue;
                    }

                    const valor = obterValor(celulas, i);

                    if (
                        !valor ||
                        obterValorNumerico(valor) === null
                    ) {
                        continue;
                    }

                    adicionarPropriedade(propriedades, {
                        secao,
                        propriedade: `${titulo} — coeficiente ${cabecalho}`,
                        valor,
                        unidade: obterUnidade(cabecalho),
                        condicoes: valorTemperatura
                            ? `Intervalo de temperatura: ${valorTemperatura} K`
                            : null,
                        metodo,
                        referencia,
                        comentario
                    });
                }

                continue;
            }

            // -----------------------------------------
            // TABELAS EXPERIMENTAIS
            // -----------------------------------------

            const cabecalhoValor = cabecalhos[0];
            const valor = obterValor(celulas, 0);

            if (!cabecalhoValor || !valor) continue;

            const condicoes = [];

            for (let i = 1; i < cabecalhos.length; i++) {
                const cabecalho = cabecalhos[i];
                const valorCelula = obterValor(celulas, i);

                if (!valorCelula) continue;

                if (
                    /Reference|Comment|Method/i.test(cabecalho)
                ) {
                    continue;
                }

                condicoes.push(`${cabecalho}: ${valorCelula}`);
            }

            adicionarPropriedade(propriedades, {
                secao,
                propriedade: titulo,
                valor,
                unidade: obterUnidade(cabecalhoValor),
                condicoes: condicoes.join('; ') || null,
                metodo,
                referencia,
                comentario
            });
        }

        return;
    }

    // -------------------------------------------------
    // FORMATO 2: TABELAS VERTICAIS DE PARÂMETROS
    // Exemplo: A (kJ/mol) | 50.43
    //          alpha      | -0.4475
    // -------------------------------------------------

    const parametros = [];
    let temperatura = null;
    let referencia = null;
    let comentario = null;
    let metodo = null;

    for (const linha of linhas) {
        const celulas = linha.celulas;

        if (
            celulas.length < 2 ||
            celulas[0].tipo !== 'th'
        ) {
            continue;
        }

        const nome = celulas[0].texto;
        const valor = celulas[1].texto;

        if (!nome || !valor) continue;

        if (/^Temperature/i.test(nome)) {
            temperatura = valor;
            continue;
        }

        if (/^Reference/i.test(nome)) {
            referencia = valor;
            continue;
        }

        if (/^Comment/i.test(nome)) {
            comentario = valor;
            continue;
        }

        if (/^Method/i.test(nome)) {
            metodo = valor;
            continue;
        }

        if (obterValorNumerico(valor) === null) continue;

        parametros.push({
            nome,
            valor,
            unidade: obterUnidade(nome)
        });
    }

    if (parametros.length > 0) {
        for (const parametro of parametros) {
            adicionarPropriedade(propriedades, {
                secao,
                propriedade: `${titulo} — ${parametro.nome}`,
                valor: parametro.valor,
                unidade: parametro.unidade,
                condicoes: temperatura
                    ? `Intervalo de temperatura: ${temperatura}`
                    : null,
                metodo,
                referencia,
                comentario
            });
        }

        return;
    }

    // -------------------------------------------------
    // FORMATO 3: FALLBACK PARA TABELAS NÃO RECONHECIDAS
    // -------------------------------------------------

    for (const linha of linhas) {
        const celulas = linha.celulas;

        if (celulas.length < 2) continue;

        const propriedade = celulas[0].texto;
        const valor = celulas[1].texto;

        if (!propriedade || !valor) continue;

        adicionarPropriedade(propriedades, {
            secao,
            propriedade: `${titulo} — ${propriedade}`,
            valor,
            unidade: obterUnidade(propriedade),
            referencia: obterReferencia(linha.html, referencias)
        });
    }
}


// -----------------------------------------------------
// INTERPRETACAO DE TODAS AS TABELAS TERMODINAMICAS
// -----------------------------------------------------

function extrairPropriedades(html, secao) {
    const propriedades = [];
    const referencias = extrairReferencias(html);

    const tabelas = [
        ...html.matchAll(
            /<table\b(?=[^>]*\bclass=["'][^"']*\bdata\b)[^>]*>[\s\S]*?<\/table>/gi
        )
    ];

    for (const resultado of tabelas) {
        const tabela = resultado[0];
        const titulo = obterAtributo(tabela, 'aria-label') || 'Dados termodinâmicos';

        if (/One dimensional data/i.test(titulo)) {
            extrairTabelaUnidimensional(
                tabela,
                secao,
                referencias,
                propriedades
            );
            continue;
        }

        if (/Constant pressure heat capacity/i.test(titulo)) {
            extrairTabelaCapacidade(
                tabela,
                titulo,
                secao,
                referencias,
                propriedades
            );
            continue;
        }

        extrairTabelaEspecializada(
            tabela,
            titulo,
            secao,
            referencias,
            propriedades
        );
    }

    return propriedades;
}

// -----------------------------------------------------
// CONSULTA DE UMA SECCAO DO NIST
// -----------------------------------------------------

async function obterHTMLNIST(identificador, mask) {
    const url = new URL(BASE_NIST);

    url.searchParams.set('ID', identificador);
    url.searchParams.set('Units', 'SI');
    url.searchParams.set('Mask', String(mask));

    const resposta = await fetch(url.toString(), {
        headers: { 'User-Agent': USER_AGENT },
        signal: AbortSignal.timeout(20000)
    });

    if (!resposta.ok) {
        throw new Error(
            `NIST respondeu com HTTP ${resposta.status} na secção ${mask}`
        );
    }

    return {
        html: await resposta.text(),
        url: url.toString()
    };
}

// -----------------------------------------------------
// PESQUISA DE UM COMPOSTO NO NIST
// -----------------------------------------------------

async function consultarNIST(termo) {
    const urlPesquisa = new URL(BASE_NIST);

    urlPesquisa.searchParams.set('Name', termo.trim());
    urlPesquisa.searchParams.set('Units', 'SI');

    const resposta = await fetch(urlPesquisa.toString(), {
        headers: { 'User-Agent': USER_AGENT },
        signal: AbortSignal.timeout(15000)
    });

    if (!resposta.ok) {
        throw new Error(`NIST respondeu com HTTP ${resposta.status}`);
    }

    const html = await resposta.text();
    const titulo = html.match(/<title>([\s\S]*?)<\/title>/i);

    const identificador =
        html.match(/(?:Struct|ID)=([A-Z]\d{4,})/i)?.[1] ||
        html.match(/(?:^|[?&])ID=([A-Z]\d{4,})/i)?.[1];

    if (!identificador || !titulo) {
        return null;
    }

    return consultarNISTPorID(identificador);
}

// -----------------------------------------------------
// CONSULTA COMPLETA DAS TRES SECCOES
// -----------------------------------------------------

async function consultarNISTPorID(identificador) {
    if (!/^C\d{4,}$/i.test(identificador)) {
        throw new Error('Identificador NIST inválido.');
    }

    const id = identificador.toUpperCase();

    const resultados = await Promise.all(
        Object.keys(SECOES).map(async mask => ({
            mask: Number(mask),
            ...(await obterHTMLNIST(id, mask))
        }))
    );

    const htmlPrincipal = resultados.find(r => r.mask === 4)?.html;

    if (!htmlPrincipal) return null;

    const titulo = htmlPrincipal.match(/<title>([\s\S]*?)<\/title>/i);

    if (!titulo) return null;

    const nome = textoHTML(titulo[1]);

    const CAS = obterCampoLista(htmlPrincipal, 'CAS Registry Number');

    const formula =
        htmlPrincipal.match(/"molecularFormula"\s*:\s*"([^"]+)"/i)?.[1] ||
        obterCampoLista(htmlPrincipal, 'Chemical formula');

    const massaMolarTexto =
        htmlPrincipal.match(/"molecularWeight"\s*:\s*"([^"]+)"/i)?.[1] ||
        obterCampoLista(htmlPrincipal, 'Molecular weight');

    const inchiKey =
        htmlPrincipal.match(/"inChIKey"\s*:\s*"([^"]+)"/i)?.[1] ||
        htmlPrincipal.match(/IUPAC Standard InChIKey:<\/strong>\s*([^<\s]+)/i)?.[1] ||
        null;

    const inchi =
        htmlPrincipal.match(/"InChI"\s*:\s*"([^"]+)"/i)?.[1] ||
        htmlPrincipal.match(/IUPAC Standard InChI:<\/strong>\s*([^<]+)/i)?.[1] ||
        null;

    const propriedades = [];

    for (const resultado of resultados) {
        const secao = SECOES[resultado.mask];

        const propriedadesSecao = extrairPropriedades(
            resultado.html,
            secao
        );

        propriedades.push(...propriedadesSecao);
    }

    const urlFonte = resultados.find(r => r.mask === 4)?.url;

    return {
        identificador_NIST: id,
        nome_NIST: nome,
        CAS,
        formula_NIST: formula,
        massa_molar_NIST: obterValorNumerico(massaMolarTexto),
        inchi,
        inchikey: inchiKey,
        url_fonte: urlFonte,
        propriedades
    };
}

// -----------------------------------------------------
// GET /nist/pesquisar?termo=etanol
// -----------------------------------------------------

router.get('/pesquisar', async (req, res) => {
    try {
        const termo = String(req.query.termo || '').trim();

        if (!termo) {
            return res.status(400).json({
                mensagem: 'Indica o nome ou número CAS do composto.'
            });
        }

        const composto = await consultarNIST(termo);

        if (!composto) {
            return res.status(404).json({
                mensagem: 'Não foi encontrada uma ficha individual para esse composto no NIST.'
            });
        }

        res.json({
            fonte: 'NIST Chemistry WebBook (SRD 69)',
            termo_pesquisado: termo,
            resultado: composto
        });
    } catch (erro) {
        console.error('Erro na pesquisa NIST:', erro.message);

        res.status(502).json({
            mensagem: 'Não foi possível consultar o NIST neste momento.',
            erro: erro.message
        });
    }
});

// -----------------------------------------------------
// POST /nist/importar
// Apenas administradores podem importar.
// Corpo: { produto_ID, identificador_NIST }
// -----------------------------------------------------

router.post('/importar', autorizarAdmin, async (req, res) => {
    let conexao;

    try {
        const produtoID = Number(req.body.produto_ID);
        const identificador = String(
            req.body.identificador_NIST || ''
        ).trim();

        if (
            !Number.isInteger(produtoID) ||
            produtoID <= 0 ||
            !/^C\d{4,}$/i.test(identificador)
        ) {
            return res.status(400).json({
                mensagem: 'Indica um produto_ID válido e um identificador NIST válido.'
            });
        }

        // Consultar o NIST antes de abrir a transação MySQL.
        const dadosNIST = await consultarNISTPorID(identificador);

        if (!dadosNIST) {
            return res.status(404).json({
                mensagem: 'Não foi encontrada uma ficha individual no NIST.'
            });
        }

        if (!dadosNIST.CAS || !dadosNIST.nome_NIST) {
            return res.status(422).json({
                mensagem: 'A ficha NIST não contém informação de identificação suficiente.'
            });
        }

        conexao = await pool.getConnection();
        await conexao.beginTransaction();

        const [produtos] = await conexao.query(
            `SELECT produto_ID, nome_comum, CAS
             FROM ProdutoQuimico
             WHERE produto_ID = ?
             FOR UPDATE`,
            [produtoID]
        );

        if (produtos.length === 0) {
            await conexao.rollback();

            return res.status(404).json({
                mensagem: 'Produto não encontrado no ChemSafe.'
            });
        }

        const CASLocal = String(produtos[0].CAS || '').trim();
        const CASNIST = String(dadosNIST.CAS || '').trim();

        if (CASLocal && CASNIST && CASLocal !== CASNIST) {
            await conexao.rollback();

            return res.status(409).json({
                mensagem: 'O CAS do resultado NIST não corresponde ao CAS do produto no ChemSafe.',
                CAS_ChemSafe: CASLocal,
                CAS_NIST: CASNIST
            });
        }

        // Confirmar que o identificador NIST não pertence a outro produto.
const [conflitosNIST] = await conexao.query(
    `SELECT produto_ID
     FROM ProdutoNIST
     WHERE identificador_NIST = ?
       AND produto_ID <> ?
     LIMIT 1
     FOR UPDATE`,
    [
        dadosNIST.identificador_NIST,
        produtoID
    ]
);

if (conflitosNIST.length > 0) {
    await conexao.rollback();

    return res.status(409).json({
        mensagem: 'Este identificador NIST já está associado a outro produto no ChemSafe.',
        produto_ID_associado: conflitosNIST[0].produto_ID,
        identificador_NIST: dadosNIST.identificador_NIST
    });
}

        await conexao.query(
            `INSERT INTO ProdutoNIST (
                produto_ID,
                identificador_NIST,
                nome_NIST,
                formula_NIST,
                massa_molar_NIST,
                inchi,
                inchikey,
                url_fonte,
                data_consulta
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, CURDATE())
            ON DUPLICATE KEY UPDATE
                identificador_NIST = VALUES(identificador_NIST),
                nome_NIST = VALUES(nome_NIST),
                formula_NIST = VALUES(formula_NIST),
                massa_molar_NIST = VALUES(massa_molar_NIST),
                inchi = VALUES(inchi),
                inchikey = VALUES(inchikey),
                url_fonte = VALUES(url_fonte),
                data_consulta = VALUES(data_consulta),
                data_importacao = CURRENT_TIMESTAMP`,
            [
                produtoID,
                dadosNIST.identificador_NIST,
                dadosNIST.nome_NIST,
                dadosNIST.formula_NIST,
                dadosNIST.massa_molar_NIST,
                dadosNIST.inchi,
                dadosNIST.inchikey,
                dadosNIST.url_fonte
            ]
        );

        const [registos] = await conexao.query(
            'SELECT nist_ID FROM ProdutoNIST WHERE produto_ID = ?',
            [produtoID]
        );

        const nistID = registos[0].nist_ID;

        // Substituir os dados anteriores pelos dados mais recentes.
        await conexao.query(
            'DELETE FROM PropriedadeNIST WHERE nist_ID = ?',
            [nistID]
        );

        for (const propriedade of dadosNIST.propriedades) {
            await conexao.query(
                `INSERT INTO PropriedadeNIST (
                    nist_ID,
                    secao,
                    propriedade,
                    valor,
                    unidade,
                    fase,
                    condicoes,
                    metodo,
                    referencia,
                    comentario
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                [
                    nistID,
                    propriedade.secao,
                    propriedade.propriedade,
                    propriedade.valor,
                    propriedade.unidade,
                    propriedade.fase,
                    propriedade.condicoes,
                    propriedade.metodo,
                    propriedade.referencia,
                    propriedade.comentario
                ]
            );
        }

        await conexao.commit();

        res.status(201).json({
            mensagem: 'Dados NIST importados e associados ao produto com sucesso.',
            produto_ID: produtoID,
            nist_ID: nistID,
            identificador_NIST: dadosNIST.identificador_NIST,
            total_propriedades: dadosNIST.propriedades.length,
            secoes: [...new Set(
                dadosNIST.propriedades.map(p => p.secao)
            )]
        });
    } catch (erro) {
        if (conexao) {
            await conexao.rollback();
        }

        console.error('Erro ao importar dados NIST:', erro.message);

        res.status(500).json({
            mensagem: 'Não foi possível importar os dados NIST.',
            erro: erro.message
        });
    } finally {
        if (conexao) {
            conexao.release();
        }
    }
});

// -----------------------------------------------------
// GET /nist/produto/:id
// Consulta dados NIST associados a um produto.
// -----------------------------------------------------

router.get('/produto/:id', async (req, res) => {
    try {
        const produtoID = Number(req.params.id);

        if (!Number.isInteger(produtoID) || produtoID <= 0) {
            return res.status(400).json({
                mensagem: 'ID de produto inválido.'
            });
        }

        const [registos] = await pool.query(
            `SELECT
                pn.*,
                pq.nome_comum,
                pq.CAS AS CAS_ChemSafe
             FROM ProdutoNIST pn
             INNER JOIN ProdutoQuimico pq
                ON pq.produto_ID = pn.produto_ID
             WHERE pn.produto_ID = ?`,
            [produtoID]
        );

        if (registos.length === 0) {
            return res.status(404).json({
                mensagem: 'Este produto ainda não tem dados importados do NIST.'
            });
        }

        const [propriedades] = await pool.query(
            `SELECT
                propriedade_NIST_ID,
                secao,
                propriedade,
                valor,
                unidade,
                fase,
                condicoes,
                metodo,
                referencia,
                comentario
             FROM PropriedadeNIST
             WHERE nist_ID = ?
             ORDER BY secao, propriedade_NIST_ID`,
            [registos[0].nist_ID]
        );

        res.json({
            produto: registos[0],
            total_propriedades: propriedades.length,
            propriedades
        });
    } catch (erro) {
        console.error(
            'Erro ao consultar dados NIST do produto:',
            erro.message
        );

        res.status(500).json({
            mensagem: 'Não foi possível consultar os dados NIST.'
        });
    }
});

module.exports = router;

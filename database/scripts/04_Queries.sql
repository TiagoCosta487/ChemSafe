
USE chemsafe;

-- =====================================================
-- CHEMSAFE
-- 04_Queries.sql
--
-- Objetivo:
-- Reunir consultas SQL para explorar e analisar os dados
-- armazenados na base de dados do ChemSafe.
--
-- As consultas permitem consultar produtos, perigos,
-- fichas de seguranca, armazenamento, incompatibilidades,
-- listas pessoais e informacao sobre contas.
--
-- Este documento destina-se a consulta e analise.
-- Nao altera nem elimina registos da base de dados.
-- =====================================================


-- =====================================================
-- 1. CONSULTAR O CATALOGO DE PRODUTOS QUIMICOS
--
-- Apresenta os principais dados de todos os produtos
-- registados, por ordem alfabetica.
-- =====================================================

SELECT
    produto_ID,
    nome_comum,
    nome_IUPAC,
    CAS,
    pubchem_ID,
    formula_quimica,
    massa_molar,
    massa_volumica,
    estado_fisico,
    ativo
FROM ProdutoQuimico
ORDER BY nome_comum;


-- =====================================================
-- 2. PESQUISAR UM PRODUTO PELO NOME OU NUMERO CAS
--
-- Exemplo de pesquisa pelo nome "etanol" ou pelo
-- respetivo numero CAS.
-- Os criterios podem ser substituidos por outros valores.
-- =====================================================

SELECT
    produto_ID,
    nome_comum,
    nome_IUPAC,
    CAS,
    formula_quimica,
    massa_molar,
    estado_fisico
FROM ProdutoQuimico
WHERE nome_comum LIKE '%etanol%'
   OR CAS = '64-17-5';


-- =====================================================
-- 3. CONSULTAR OS PERIGOS ASSOCIADOS A CADA PRODUTO
--
-- Relaciona os produtos quimicos com as classificacoes
-- de perigo registadas na base de dados, incluindo
-- a respetiva fonte de informacao.
-- =====================================================

SELECT
    p.nome_comum AS produto,
    p.CAS,
    pe.codigo_H,
    pe.classe_perigo,
    pe.categoria_perigo,
    pe.descricao AS descricao_perigo,
    pp.fonte,
    pp.data_validacao
FROM ProdutoQuimico p
JOIN ProdutoPerigo pp
    ON p.produto_ID = pp.produto_ID
JOIN Perigo pe
    ON pp.perigo_ID = pe.perigo_ID
ORDER BY p.nome_comum, pe.codigo_H;


-- =====================================================
-- 4. CONSULTAR AS FICHAS DE DADOS DE SEGURANCA
--
-- Apresenta as fichas associadas aos produtos,
-- incluindo fornecedor, versao, idioma e datas.
-- =====================================================

SELECT
    p.nome_comum AS produto,
    p.CAS,
    f.fornecedor,
    f.versao,
    f.idioma,
    f.data_emissao,
    f.data_revisao,
    f.documento
FROM FichaSeguranca f
JOIN ProdutoQuimico p
    ON f.produto_ID = p.produto_ID
ORDER BY p.nome_comum, f.data_emissao DESC;


-- =====================================================
-- 5. CONSULTAR O INVENTARIO E OS LOCAIS DE ARMAZENAMENTO
--
-- Apresenta os produtos armazenados, as respetivas
-- quantidades e unidades, bem como os locais onde
-- se encontram registados.
-- =====================================================

SELECT
    p.nome_comum AS produto,
    p.CAS,
    a.quantidade,
    a.unidade,
    l.nome AS local_armazenamento,
    a.data_registo,
    a.data_validade
FROM Armazenamento a
JOIN ProdutoQuimico p
    ON a.produto_ID = p.produto_ID
JOIN LocalArmazenamento l
    ON a.local_ID = l.local_ID
ORDER BY l.nome, p.nome_comum;


-- =====================================================
-- 6. CONSULTAR AS INCOMPATIBILIDADES REGISTADAS
--
-- Apresenta os pares de produtos identificados como
-- incompatíveis, o motivo indicado e a fonte utilizada.
-- =====================================================


-- =====================================================
-- 6. CONSULTAR AS INCOMPATIBILIDADES REGISTADAS
--
-- Apresenta a classificacao da fonte, os ambitos dos
-- produtos e o estado de validacao da informacao.
-- =====================================================

SELECT
    i.incompatibilidade_ID,
    pa.nome_comum AS produto_A,
    pa.CAS AS CAS_produto_A,
    pb.nome_comum AS produto_B,
    pb.CAS AS CAS_produto_B,
    i.classificacao_fonte,
    i.ambito_produto_A,
    i.ambito_produto_B,
    i.estado_validacao,
    i.fonte,
    i.motivo,
    i.data_validacao
FROM Incompatibilidade i
INNER JOIN ProdutoQuimico pa
    ON i.produto_A_ID = pa.produto_ID
INNER JOIN ProdutoQuimico pb
    ON i.produto_B_ID = pb.produto_ID
ORDER BY
    CASE i.estado_validacao
        WHEN 'por_verificar' THEN 1
        WHEN 'validada' THEN 2
        WHEN 'rejeitada' THEN 3
    END,
    pa.nome_comum,
    pb.nome_comum;



-- =====================================================
-- 7. CONSULTAR AS LISTAS PESSOAIS E OS SEUS PRODUTOS
--
-- Apresenta as listas de cada conta e os produtos
-- associados. As listas sem produtos tambem sao
-- apresentadas, devido a utilizacao de LEFT JOIN.
-- =====================================================

SELECT
    c.email,
    l.nome AS nome_lista,
    p.nome_comum AS produto,
    lp.data_adicao
FROM Lista l
JOIN Conta c
    ON l.conta_ID = c.conta_ID
LEFT JOIN ListaProduto lp
    ON l.lista_ID = lp.lista_ID
LEFT JOIN ProdutoQuimico p
    ON lp.produto_ID = p.produto_ID
ORDER BY c.email, l.nome, p.nome_comum;


-- =====================================================
-- 8. CONSULTAR A HIERARQUIA DOS LOCAIS DE ARMAZENAMENTO
--
-- Apresenta cada local e, quando aplicavel, o respetivo
-- local hierarquicamente superior.
-- =====================================================

SELECT
    filho.nome AS local,
    filho.tipo_local,
    pai.nome AS local_pai
FROM LocalArmazenamento filho
LEFT JOIN LocalArmazenamento pai
    ON filho.local_pai_ID = pai.local_ID
ORDER BY pai.nome, filho.nome;


-- =====================================================
-- 9. IDENTIFICAR PRODUTOS SEM FICHA DE SEGURANCA
--
-- Identifica os produtos para os quais ainda nao existe
-- qualquer ficha de dados de seguranca registada.
-- =====================================================

SELECT
    p.produto_ID,
    p.nome_comum,
    p.CAS
FROM ProdutoQuimico p
LEFT JOIN FichaSeguranca f
    ON p.produto_ID = f.produto_ID
WHERE f.ficha_ID IS NULL
ORDER BY p.nome_comum;


-- =====================================================
-- 10. CONTAR OS PERIGOS ASSOCIADOS A CADA PRODUTO
--
-- Apresenta o numero de classificacoes de perigo
-- associadas a cada produto, incluindo os produtos
-- que ainda nao possuem perigos registados.
-- =====================================================

SELECT
    p.nome_comum AS produto,
    COUNT(pp.perigo_ID) AS total_perigos
FROM ProdutoQuimico p
LEFT JOIN ProdutoPerigo pp
    ON p.produto_ID = pp.produto_ID
GROUP BY p.produto_ID, p.nome_comum
ORDER BY total_perigos DESC;


-- =====================================================
-- 11. CONSULTAR AS CONTAS E OS RESPETIVOS PERFIS
--
-- Apresenta os dados das contas, os seus papeis
-- no sistema e a informacao dos perfis associados.
-- =====================================================

SELECT
    c.conta_ID,
    c.email,
    c.papel,
    pf.nome_utilizador,
    pf.idioma
FROM Conta c
LEFT JOIN Perfil pf
    ON c.conta_ID = pf.conta_ID
ORDER BY c.conta_ID;


-- =====================================================
-- 12. CONSULTAR AS QUANTIDADES ARMAZENADAS POR PRODUTO
--
-- Soma as quantidades registadas para cada produto,
-- agrupando tambem por unidade de medida para evitar
-- somar valores expressos em unidades diferentes.
-- =====================================================

SELECT
    p.nome_comum AS produto,
    a.unidade,
    SUM(a.quantidade) AS quantidade_total
FROM Armazenamento a
JOIN ProdutoQuimico p
    ON a.produto_ID = p.produto_ID
GROUP BY p.produto_ID, p.nome_comum, a.unidade
ORDER BY p.nome_comum;




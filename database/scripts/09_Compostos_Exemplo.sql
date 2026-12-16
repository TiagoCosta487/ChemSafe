
USE chemsafe;

-- =========================================================
-- CHEMSAFE
-- 09 - COMPOSTOS QUÍMICOS DE EXEMPLO
-- =========================================================
--
-- FINALIDADE
-- Inserir cinco compostos de demonstração no catálogo,
-- permitindo testar consultas, relações e apresentação
-- de propriedades físico-químicas.
--
-- Este conjunto não representa o catálogo definitivo do
-- ChemSafe nem substitui o conjunto de substâncias definido
-- para a demonstração final do projeto.
--
-- COMPOSTOS INCLUÍDOS
--   Água;
--   Glicerol;
--   Cloreto de sódio;
--   Sacarose;
--   Ácido cítrico.
--
-- CRITÉRIO DE DUPLICAÇÃO
-- Um composto só é inserido se não existir já um registo
-- com o mesmo CAS ou PubChem ID.
--
-- Este script não atualiza registos existentes. Se um
-- composto já estiver no catálogo, os seus dados são
-- preservados, mesmo que os valores abaixo sejam diferentes.
--
-- NOTA CIENTÍFICA
-- As propriedades físico-químicas são valores de referência.
-- A massa volúmica depende, entre outros fatores, da
-- temperatura, pressão, pureza e forma da substância.
-- Estes valores não substituem dados de FDS nem uma
-- validação documental.
--
-- EXECUÇÃO
-- Script opcional para ambiente de demonstração/teste.
-- Não é necessário executá-lo para criar a estrutura da BD.
-- =========================================================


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

SELECT
    novos.nome_comum,
    novos.nome_IUPAC,
    novos.CAS,
    novos.pubchem_ID,
    novos.formula_quimica,
    novos.massa_molar,
    novos.massa_volumica,
    novos.estado_fisico,
    novos.ativo

FROM
(
    -- Água
    SELECT
        'Água' AS nome_comum,
        'Oxidano' AS nome_IUPAC,
        '7732-18-5' AS CAS,
        962 AS pubchem_ID,
        'H2O' AS formula_quimica,
        18.015 AS massa_molar,
        0.997 AS massa_volumica,
        'liquido' AS estado_fisico,
        1 AS ativo

    UNION ALL

    -- Glicerol
    SELECT
        'Glicerol',
        'Propano-1,2,3-triol',
        '56-81-5',
        753,
        'C3H8O3',
        92.094,
        1.261,
        'liquido',
        1

    UNION ALL

    -- Cloreto de sódio
    SELECT
        'Cloreto de sódio',
        'Cloreto de sódio',
        '7647-14-5',
        5234,
        'NaCl',
        58.440,
        2.165,
        'solido',
        1

    UNION ALL

    -- Sacarose
    SELECT
        'Sacarose',
        'Beta-D-frutofuranosil alfa-D-glucopiranosido',
        '57-50-1',
        5988,
        'C12H22O11',
        342.300,
        1.587,
        'solido',
        1

    UNION ALL

    -- Ácido cítrico
    SELECT
        'Ácido cítrico',
        'Ácido 2-hidroxipropano-1,2,3-tricarboxílico',
        '77-92-9',
        311,
        'C6H8O7',
        192.120,
        1.665,
        'solido',
        1

) AS novos

WHERE NOT EXISTS
(
    SELECT 1
    FROM ProdutoQuimico AS existente
    WHERE existente.CAS = novos.CAS
       OR existente.pubchem_ID = novos.pubchem_ID
);


-- =========================================================
-- VERIFICAÇÃO DOS COMPOSTOS DE EXEMPLO
-- =========================================================
-- A consulta permite confirmar quais dos cinco compostos
-- estão presentes após a execução.
--
-- Se algum composto já existia antes da execução, será
-- apresentado na mesma. Por isso, esta consulta confirma
-- a presença dos registos, não prova que foram inseridos
-- nesta execução.
-- =========================================================

SELECT
    produto_ID,
    nome_comum,
    nome_IUPAC,
    CAS,
    pubchem_ID,
    formula_quimica,
    massa_molar,
    massa_volumica,
    unidade_massa_volumica,
    estado_fisico,
    ativo
FROM ProdutoQuimico
WHERE CAS IN
(
    '7732-18-5',
    '56-81-5',
    '7647-14-5',
    '57-50-1',
    '77-92-9'
)
ORDER BY nome_comum;


-- =========================================================
-- VERIFICAÇÃO DE EVENTUAIS DUPLICADOS NO CATÁLOGO
-- =========================================================
-- As restrições UNIQUE da tabela já impedem duplicados
-- exatos de CAS e PubChem ID. Esta consulta é útil para
-- confirmar a consistência dos identificadores registados.
-- =========================================================

SELECT
    CAS,
    COUNT(*) AS total_registos
FROM ProdutoQuimico
WHERE CAS IS NOT NULL
GROUP BY CAS
HAVING COUNT(*) > 1;

SELECT
    pubchem_ID,
    COUNT(*) AS total_registos
FROM ProdutoQuimico
WHERE pubchem_ID IS NOT NULL
GROUP BY pubchem_ID
HAVING COUNT(*) > 1;


USE chemsafe;

-- =========================================================
-- CHEMSAFE
-- 09 - Compostos químicos de exemplo
-- =========================================================
--
-- Adiciona cinco compostos de referência ao catálogo.
--
-- NOTA:
-- Os valores são dados físico-químicos de referência.
-- Não substituem fichas de dados de segurança (FDS),
-- classificação GHS ou validação técnica.
--
-- A massa volúmica pode variar com a temperatura
-- e com a pureza da amostra.
--
-- O script não atualiza produtos existentes.
-- Se o CAS ou o PubChem CID já estiver registado,
-- o respetivo composto é ignorado.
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
-- VERIFICAÇÃO DOS CINCO COMPOSTOS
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

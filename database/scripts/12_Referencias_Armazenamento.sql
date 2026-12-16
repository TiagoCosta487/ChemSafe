
USE chemsafe;

-- =========================================================
-- CHEMSAFE
-- 12 - REFERÊNCIAS DOCUMENTAIS DE ARMAZENAMENTO
-- =========================================================
--
-- FINALIDADE
-- Guardar fontes documentais e recomendações associadas
-- aos locais de armazenamento registados no ChemSafe.
--
-- EXEMPLOS DE INFORMAÇÃO
--   - entidade responsável pela publicação;
--   - título do documento ou página;
--   - endereço eletrónico da fonte;
--   - secção relevante;
--   - recomendação aplicável ao local;
--   - data em que a fonte foi consultada.
--
-- RELAÇÃO
-- Um local de armazenamento pode possuir várias referências.
-- Cada referência pertence obrigatoriamente a um único local.
--
-- INTEGRIDADE REFERENCIAL
-- ON DELETE CASCADE significa que, quando um local é
-- eliminado, as referências associadas também são eliminadas.
-- ON UPDATE CASCADE propaga alterações ao identificador
-- do local referenciado.
--
-- LIMITAÇÃO
-- A tabela guarda referências e recomendações documentais.
-- Não representa, por si só, uma validação automática da
-- adequação de um local a todos os produtos nele armazenados.
--
-- IMPORTANTE
-- CREATE TABLE IF NOT EXISTS não modifica uma tabela que
-- já exista. Alterações posteriores exigem uma migração.
-- =========================================================


CREATE TABLE IF NOT EXISTS ReferenciaArmazenamento (

    referencia_ID INT UNSIGNED NOT NULL AUTO_INCREMENT,

    -- Local ao qual a referência documental diz respeito.
    local_ID INT UNSIGNED NOT NULL,

    -- Entidade responsável pela informação.
    -- Exemplo: ECHA, legislação, entidade técnica ou fabricante.
    entidade VARCHAR(150) NOT NULL,

    -- Título do documento, norma ou página consultada.
    titulo VARCHAR(255) NOT NULL,

    -- Endereço eletrónico da fonte documental.
    url VARCHAR(1000) NOT NULL,

    -- Secção, capítulo ou artigo relevante, quando aplicável.
    secao VARCHAR(150) DEFAULT NULL,

    -- Recomendação ou excerto interpretado para o contexto
    -- do local de armazenamento.
    recomendacao TEXT NOT NULL,

    -- Data em que a fonte foi consultada.
    data_consulta DATE NOT NULL,

    PRIMARY KEY (referencia_ID),

    -- Índice para acelerar a consulta de referências por local.
    KEY idx_referencia_local (local_ID),

    CONSTRAINT fk_referencia_local
        FOREIGN KEY (local_ID)
        REFERENCES LocalArmazenamento(local_ID)
        ON DELETE CASCADE
        ON UPDATE CASCADE

) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_0900_ai_ci;


-- =========================================================
-- VERIFICAÇÃO DA ESTRUTURA E DAS RELAÇÕES
-- =========================================================

-- 1. Confirmar colunas e tipos de dados.
DESCRIBE ReferenciaArmazenamento;

-- 2. Confirmar índices.
SHOW INDEX FROM ReferenciaArmazenamento;

-- 3. Confirmar a chave estrangeira e as regras de eliminação
--    e atualização.
SELECT
    kcu.CONSTRAINT_NAME,
    kcu.COLUMN_NAME,
    kcu.REFERENCED_TABLE_NAME,
    kcu.REFERENCED_COLUMN_NAME,
    rc.DELETE_RULE,
    rc.UPDATE_RULE
FROM information_schema.KEY_COLUMN_USAGE AS kcu
INNER JOIN information_schema.REFERENTIAL_CONSTRAINTS AS rc
    ON rc.CONSTRAINT_SCHEMA = kcu.CONSTRAINT_SCHEMA
   AND rc.CONSTRAINT_NAME = kcu.CONSTRAINT_NAME
WHERE kcu.CONSTRAINT_SCHEMA = DATABASE()
  AND kcu.TABLE_NAME = 'ReferenciaArmazenamento'
  AND kcu.REFERENCED_TABLE_NAME IS NOT NULL;

-- 4. Consultar o número de referências associadas a cada local.
--    O LEFT JOIN permite incluir locais sem referências.
SELECT
    l.local_ID,
    l.nome AS local_armazenamento,
    COUNT(r.referencia_ID) AS total_referencias
FROM LocalArmazenamento AS l
LEFT JOIN ReferenciaArmazenamento AS r
    ON r.local_ID = l.local_ID
GROUP BY
    l.local_ID,
    l.nome
ORDER BY l.nome;

-- 5. Consultar as referências completas registadas.
SELECT
    r.referencia_ID,
    l.nome AS local_armazenamento,
    r.entidade,
    r.titulo,
    r.secao,
    r.url,
    r.recomendacao,
    r.data_consulta
FROM ReferenciaArmazenamento AS r
INNER JOIN LocalArmazenamento AS l
    ON l.local_ID = r.local_ID
ORDER BY l.nome, r.entidade, r.titulo;

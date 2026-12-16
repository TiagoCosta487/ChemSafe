
USE chemsafe;

-- =========================================================
-- CHEMSAFE
-- 07 - VERIFICAÇÃO DAS VALIDAÇÕES
-- =========================================================
--
-- O ChemSafe não implementa triggers nesta versão.
--
-- As validações encontram-se distribuídas entre:
--
-- 1. Restrições da base de dados:
--    - PRIMARY KEY;
--    - FOREIGN KEY;
--    - UNIQUE;
--    - CHECK;
--    - ENUM;
--    - NOT NULL.
--
-- 2. Validações realizadas no backend:
--    - Verificação de dados recebidos pela API;
--    - Validação de permissões administrativas;
--    - Prevenção de hierarquias circulares;
--    - Ordenação dos identificadores dos pares
--      de incompatibilidade;
--    - Verificação de existência dos produtos.
--
-- Esta separação permite que as regras fundamentais
-- sejam protegidas pela base de dados e que as regras
-- dependentes do contexto da aplicação sejam tratadas
-- pela lógica do servidor.
--
-- Este ficheiro é apenas informativo e de verificação.
-- Não cria nem altera triggers.
-- =========================================================


-- 1. CONSULTAR OS TRIGGERS EXISTENTES NO ESQUEMA

SELECT
    TRIGGER_NAME,
    EVENT_MANIPULATION,
    EVENT_OBJECT_TABLE,
    ACTION_TIMING
FROM information_schema.TRIGGERS
WHERE TRIGGER_SCHEMA = DATABASE()
ORDER BY EVENT_OBJECT_TABLE, TRIGGER_NAME;


-- 2. CONSULTAR AS RESTRIÇÕES CHECK

SELECT
    tc.TABLE_NAME,
    tc.CONSTRAINT_NAME,
    cc.CHECK_CLAUSE
FROM information_schema.TABLE_CONSTRAINTS AS tc
INNER JOIN information_schema.CHECK_CONSTRAINTS AS cc
    ON tc.CONSTRAINT_SCHEMA = cc.CONSTRAINT_SCHEMA
   AND tc.CONSTRAINT_NAME = cc.CONSTRAINT_NAME
WHERE tc.CONSTRAINT_SCHEMA = DATABASE()
  AND tc.CONSTRAINT_TYPE = 'CHECK'
ORDER BY tc.TABLE_NAME, tc.CONSTRAINT_NAME;

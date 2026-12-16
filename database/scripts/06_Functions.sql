
USE chemsafe;

-- =========================================================
-- CHEMSAFE
-- 06 - FUNÇÕES SQL
-- Compatibilidade: MySQL 8.0+
-- =========================================================
--
-- Este ficheiro define funções armazenadas que devolvem
-- valores calculados a partir dos registos existentes.
--
-- Ao contrário dos procedimentos, estas funções devolvem
-- um resultado escalar que pode ser utilizado diretamente
-- numa expressão SQL.
--
-- Funções incluídas:
--   1. fn_total_perigos
--   2. fn_total_fichas
--
-- As funções não modificam os dados da base de dados.
-- =========================================================


-- =========================================================
-- 1. CONTAR OS PERIGOS DISTINTOS DE UM PRODUTO
-- =========================================================
--
-- Recebe o identificador de um produto químico e devolve
-- o número de perigos distintos que lhe estão associados.
--
-- COUNT(DISTINCT perigo_ID) evita contar repetidamente
-- o mesmo código de perigo caso existam várias associações
-- ao mesmo perigo, provenientes de fontes diferentes.
-- =========================================================

DROP FUNCTION IF EXISTS fn_total_perigos;

DELIMITER $$

CREATE FUNCTION fn_total_perigos(
    p_produto_ID INT UNSIGNED
)
RETURNS INT
READS SQL DATA
BEGIN
    DECLARE v_total INT DEFAULT 0;

    SELECT COUNT(DISTINCT perigo_ID)
    INTO v_total
    FROM ProdutoPerigo
    WHERE produto_ID = p_produto_ID;

    RETURN v_total;
END $$

DELIMITER ;


-- =========================================================
-- 2. CONTAR AS FICHAS DE SEGURANÇA DE UM PRODUTO
-- =========================================================
--
-- Recebe o identificador de um produto químico e devolve
-- o número de fichas de segurança que lhe estão associadas.
--
-- A contagem considera todos os registos existentes,
-- independentemente do respetivo estado de validação.
-- =========================================================

DROP FUNCTION IF EXISTS fn_total_fichas;

DELIMITER $$

CREATE FUNCTION fn_total_fichas(
    p_produto_ID INT UNSIGNED
)
RETURNS INT
READS SQL DATA
BEGIN
    DECLARE v_total INT DEFAULT 0;

    SELECT COUNT(*)
    INTO v_total
    FROM FichaSeguranca
    WHERE produto_ID = p_produto_ID;

    RETURN v_total;
END $$

DELIMITER ;


-- =========================================================
-- 3. VERIFICAÇÃO DAS FUNÇÕES
-- =========================================================
--
-- Permite confirmar as funções registadas no esquema.
-- =========================================================

SELECT
    ROUTINE_NAME,
    ROUTINE_TYPE,
    CREATED,
    LAST_ALTERED
FROM information_schema.ROUTINES
WHERE ROUTINE_SCHEMA = DATABASE()
  AND ROUTINE_TYPE = 'FUNCTION'
ORDER BY ROUTINE_NAME;

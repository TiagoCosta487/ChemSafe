
USE chemsafe;

-- =====================================================
-- CHEMSAFE
-- 06 - FUNCOES
-- MySQL 8.0+
-- =====================================================

-- =====================================================
-- 1. TOTAL DE PERIGOS DISTINTOS DE UM PRODUTO
-- =====================================================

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

-- =====================================================
-- 2. TOTAL DE FICHAS DE SEGURANCA DE UM PRODUTO
-- =====================================================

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

-- =====================================================
-- 3. TOTAL DE LOCAIS ONDE UM PRODUTO ESTA ARMAZENADO
-- =====================================================

DROP FUNCTION IF EXISTS fn_total_locais_produto;

DELIMITER $$

CREATE FUNCTION fn_total_locais_produto(
    p_produto_ID INT UNSIGNED
)
RETURNS INT
READS SQL DATA
BEGIN
    DECLARE v_total INT DEFAULT 0;

    SELECT COUNT(DISTINCT local_ID)
    INTO v_total
    FROM Armazenamento
    WHERE produto_ID = p_produto_ID;

    RETURN v_total;
END $$

DELIMITER ;

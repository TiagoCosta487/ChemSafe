
USE chemsafe;

-- =========================================================
-- FUNÇÃO 1 - Contar os perigos de um produto químico
-- Devolve o número de perigos GHS associados ao produto.
-- Se não existirem perigos associados, devolve zero.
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

    SELECT COUNT(*)
    INTO v_total
    FROM ProdutoPerigo
    WHERE produto_ID = p_produto_ID;

    RETURN v_total;
END $$

DELIMITER ;


-- =========================================================
-- FUNÇÃO 2 - Contar as fichas de segurança de um produto
-- Devolve o número de fichas de segurança registadas
-- para o produto, independentemente do idioma ou fornecedor.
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
-- FUNÇÃO 3 - Contar os locais de armazenamento de um produto
-- Devolve o número de locais distintos onde o produto
-- se encontra registado no inventário.
-- =========================================================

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


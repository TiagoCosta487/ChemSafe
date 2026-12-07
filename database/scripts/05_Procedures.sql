
USE chemsafe;

-- =========================================================
-- PROCEDURE 1 - Pesquisar produtos químicos
-- Permite pesquisar produtos pelo nome comum ou pelo
-- número CAS, apresentando os respetivos dados principais.
-- =========================================================

DROP PROCEDURE IF EXISTS sp_pesquisar_produto;

DELIMITER $$

CREATE PROCEDURE sp_pesquisar_produto(
    IN p_termo VARCHAR(200)
)
BEGIN
    DECLARE v_termo VARCHAR(200);

    SET v_termo = TRIM(p_termo);

    -- Impede pesquisas sem um termo válido.
    IF v_termo IS NULL OR v_termo = '' THEN
        SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT = 'Indique um nome ou número CAS para pesquisar.';
    END IF;

    SELECT
        produto_ID,
        nome_comum,
        nome_IUPAC,
        CAS,
        formula_quimica,
        massa_molar,
        estado_fisico
    FROM ProdutoQuimico
    WHERE nome_comum LIKE CONCAT('%', v_termo, '%')
       OR CAS = v_termo
    ORDER BY nome_comum;
END $$

DELIMITER ;


-- =========================================================
-- PROCEDURE 2 - Consultar o inventário de um local
-- Apresenta os produtos armazenados num determinado local,
-- incluindo quantidades, unidades e datas de registo
-- e validade, quando disponíveis.
-- =========================================================

DROP PROCEDURE IF EXISTS sp_consultar_inventario_local;

DELIMITER $$

CREATE PROCEDURE sp_consultar_inventario_local(
    IN p_local_ID INT UNSIGNED
)
BEGIN

    -- Verifica se foi indicado um identificador de local.
    IF p_local_ID IS NULL THEN
        SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT = 'É necessário indicar um local de armazenamento.';
    END IF;

    SELECT
        l.local_ID,
        l.nome AS local_armazenamento,
        p.produto_ID,
        p.nome_comum AS produto,
        p.CAS,
        a.quantidade,
        a.unidade,
        a.data_registo,
        a.data_validade
    FROM Armazenamento a
    INNER JOIN ProdutoQuimico p
        ON a.produto_ID = p.produto_ID
    INNER JOIN LocalArmazenamento l
        ON a.local_ID = l.local_ID
    WHERE l.local_ID = p_local_ID
    ORDER BY p.nome_comum;

END $$

DELIMITER ;


-- =========================================================
-- PROCEDURE 3 - Consultar os perigos de um produto químico
-- Apresenta os perigos GHS associados a um produto,
-- incluindo a respetiva classificação, código H,
-- pictograma, palavra-sinal e fonte da informação.
-- =========================================================

DROP PROCEDURE IF EXISTS sp_consultar_perigos_produto;

DELIMITER $$

CREATE PROCEDURE sp_consultar_perigos_produto(
    IN p_produto_ID INT UNSIGNED
)
BEGIN

    -- Verifica se foi indicado um identificador de produto.
    IF p_produto_ID IS NULL THEN
        SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT = 'É necessário indicar um produto químico.';
    END IF;

    SELECT
        p.produto_ID,
        p.nome_comum AS produto,
        per.perigo_ID,
        per.codigo_H,
        per.classe_perigo,
        per.categoria_perigo,
        per.pictograma_GHS,
        per.palavra_sinal,
        per.descricao,
        pp.tipo_classificacao,
        pp.fonte,
        pp.ATP,
        pp.data_inicio,
        pp.data_fim,
        pp.data_validacao
    FROM ProdutoPerigo pp
    INNER JOIN ProdutoQuimico p
        ON pp.produto_ID = p.produto_ID
    INNER JOIN Perigo per
        ON pp.perigo_ID = per.perigo_ID
    WHERE p.produto_ID = p_produto_ID
    ORDER BY per.codigo_H;

END $$

DELIMITER ;


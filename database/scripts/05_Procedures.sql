
USE chemsafe;

-- =========================================================
-- CHEMSAFE
-- 05 - PROCEDIMENTOS ARMAZENADOS
-- Compatibilidade: MySQL 8.0+
-- =========================================================
--
-- Este ficheiro define procedimentos armazenados para
-- executar operações de consulta diretamente na base
-- de dados.
--
-- Os procedimentos permitem centralizar consultas
-- reutilizáveis, evitando repetir a mesma instrução SQL
-- em diferentes operações.
--
-- Procedimentos incluídos:
--   1. sp_pesquisar_produto
--   2. sp_consultar_inventario_local
--
-- Este ficheiro não cria tabelas nem insere dados.
-- Deve ser executado depois da criação do esquema.
-- =========================================================


-- =========================================================
-- 1. PESQUISAR PRODUTOS QUÍMICOS
-- =========================================================
--
-- Permite pesquisar produtos através do nome comum
-- ou do número CAS.
--
-- O parâmetro recebido é tratado com TRIM para remover
-- espaços no início e no fim.
--
-- A pesquisa pelo nome utiliza correspondência parcial,
-- enquanto o número CAS é comparado integralmente.
-- =========================================================

DROP PROCEDURE IF EXISTS sp_pesquisar_produto;

DELIMITER $$

CREATE PROCEDURE sp_pesquisar_produto(
    IN p_termo VARCHAR(200)
)
BEGIN
    DECLARE v_termo VARCHAR(200);

    SET v_termo = TRIM(p_termo);

    -- Uma pesquisa vazia não deve devolver todo o catálogo.
    -- O erro explícito obriga o utilizador a fornecer um termo.
    IF v_termo IS NULL OR v_termo = '' THEN
        SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT =
                'Indique um nome ou número CAS para pesquisar.';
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
-- 2. CONSULTAR O INVENTÁRIO DE UM LOCAL
-- =========================================================
--
-- Recebe o identificador de um local de armazenamento
-- e apresenta os produtos aí registados.
--
-- A consulta relaciona três tabelas:
--   - Armazenamento: quantidade e datas;
--   - ProdutoQuimico: identificação da substância;
--   - LocalArmazenamento: identificação do local.
--
-- A utilização de INNER JOIN garante que apenas são
-- apresentados registos com correspondências nas três
-- tabelas relacionadas.
-- =========================================================

DROP PROCEDURE IF EXISTS sp_consultar_inventario_local;

DELIMITER $$

CREATE PROCEDURE sp_consultar_inventario_local(
    IN p_local_ID INT UNSIGNED
)
BEGIN

    -- O identificador do local é obrigatório.
    IF p_local_ID IS NULL THEN
        SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT =
                'É necessário indicar um local de armazenamento.';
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
    FROM Armazenamento AS a
    INNER JOIN ProdutoQuimico AS p
        ON a.produto_ID = p.produto_ID
    INNER JOIN LocalArmazenamento AS l
        ON a.local_ID = l.local_ID
    WHERE l.local_ID = p_local_ID
    ORDER BY p.nome_comum;

END $$

DELIMITER ;


-- =========================================================
-- 3. VERIFICAÇÃO DOS PROCEDIMENTOS
-- =========================================================
--
-- A consulta seguinte permite confirmar os procedimentos
-- armazenados existentes no esquema atual.
-- Não altera a estrutura nem os dados.
-- =========================================================

SELECT
    ROUTINE_NAME,
    ROUTINE_TYPE,
    CREATED,
    LAST_ALTERED
FROM information_schema.ROUTINES
WHERE ROUTINE_SCHEMA = DATABASE()
  AND ROUTINE_TYPE = 'PROCEDURE'
ORDER BY ROUTINE_NAME;

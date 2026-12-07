
USE chemsafe;

-- =========================================================
-- CHEMSAFE | 07 - TRIGGERS
-- =========================================================
-- Validacao da hierarquia de locais e normalizacao das
-- incompatibilidades.
--
-- O trigger de UPDATE percorre a cadeia de pais para impedir
-- ciclos indiretos que envolvam o local atualizado.
-- =========================================================

-- 1. VALIDAR A INSERCAO DE LOCAIS
DROP TRIGGER IF EXISTS trg_validar_local_pai_insert;

DELIMITER $$

CREATE TRIGGER trg_validar_local_pai_insert
BEFORE INSERT ON LocalArmazenamento
FOR EACH ROW
BEGIN
    -- Impede a autorreferencia quando o ID e fornecido
    -- explicitamente na insercao.
    IF NEW.local_pai_ID IS NOT NULL
       AND NEW.local_ID IS NOT NULL
       AND NEW.local_pai_ID = NEW.local_ID THEN

        SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT =
            'Um local nao pode ser pai de si proprio.';

    END IF;
END $$

DELIMITER ;


-- 2. VALIDAR A ATUALIZACAO DA HIERARQUIA
DROP TRIGGER IF EXISTS trg_validar_local_pai_update;

DELIMITER $$

CREATE TRIGGER trg_validar_local_pai_update
BEFORE UPDATE ON LocalArmazenamento
FOR EACH ROW
BEGIN
    DECLARE v_ancestral INT UNSIGNED DEFAULT NULL;
    DECLARE v_proximo INT UNSIGNED DEFAULT NULL;
    DECLARE v_passos INT UNSIGNED DEFAULT 0;
    DECLARE v_limite INT UNSIGNED DEFAULT 0;

    IF NEW.local_pai_ID IS NOT NULL THEN

        -- Impede que o local seja pai de si proprio.
        IF NEW.local_pai_ID = NEW.local_ID THEN

            SIGNAL SQLSTATE '45000'
                SET MESSAGE_TEXT =
                'Um local nao pode ser pai de si proprio.';

        END IF;

        -- Determina o numero de locais existentes para limitar
        -- a percorrencia da hierarquia.
        SELECT COUNT(*)
        INTO v_limite
        FROM LocalArmazenamento;

        -- Comeca a percorrer a partir do novo local pai.
        SET v_ancestral = NEW.local_pai_ID;

        WHILE v_ancestral IS NOT NULL
              AND v_passos <= v_limite DO

            -- Se encontrar o proprio local atualizado,
            -- a alteracao criaria um ciclo.
            IF v_ancestral = NEW.local_ID THEN

                SIGNAL SQLSTATE '45000'
                    SET MESSAGE_TEXT =
                    'A alteracao criaria um ciclo na hierarquia dos locais.';

            END IF;

            SET v_proximo = NULL;

            SELECT local_pai_ID
            INTO v_proximo
            FROM LocalArmazenamento
            WHERE local_ID = v_ancestral;

            SET v_ancestral = v_proximo;
            SET v_passos = v_passos + 1;

        END WHILE;

    END IF;
END $$

DELIMITER ;


-- 3. NORMALIZAR INCOMPATIBILIDADES NA INSERCAO
DROP TRIGGER IF EXISTS trg_normalizar_incompatibilidade_insert;

DELIMITER $$

CREATE TRIGGER trg_normalizar_incompatibilidade_insert
BEFORE INSERT ON Incompatibilidade
FOR EACH ROW
BEGIN
    DECLARE v_temp INT UNSIGNED;

    -- Um produto nao pode ser incompativel consigo proprio.
    IF NEW.produto_A_ID = NEW.produto_B_ID THEN

        SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT =
            'Um produto nao pode ser incompativel consigo proprio.';

    -- Mantem sempre o menor ID em produto_A_ID.
    ELSEIF NEW.produto_A_ID > NEW.produto_B_ID THEN

        SET v_temp = NEW.produto_A_ID;
        SET NEW.produto_A_ID = NEW.produto_B_ID;
        SET NEW.produto_B_ID = v_temp;

    END IF;
END $$

DELIMITER ;


-- 4. NORMALIZAR INCOMPATIBILIDADES NA ATUALIZACAO
DROP TRIGGER IF EXISTS trg_normalizar_incompatibilidade_update;

DELIMITER $$

CREATE TRIGGER trg_normalizar_incompatibilidade_update
BEFORE UPDATE ON Incompatibilidade
FOR EACH ROW
BEGIN
    DECLARE v_temp INT UNSIGNED;

    -- Um produto nao pode ser incompativel consigo proprio.
    IF NEW.produto_A_ID = NEW.produto_B_ID THEN

        SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT =
            'Um produto nao pode ser incompativel consigo proprio.';

    -- Mantem sempre o menor ID em produto_A_ID.
    ELSEIF NEW.produto_A_ID > NEW.produto_B_ID THEN

        SET v_temp = NEW.produto_A_ID;
        SET NEW.produto_A_ID = NEW.produto_B_ID;
        SET NEW.produto_B_ID = v_temp;

    END IF;
END $$

DELIMITER ;



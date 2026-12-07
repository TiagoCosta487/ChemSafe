
USE chemsafe;

-- =========================================================
-- CHEMSAFE | 12 - REFERENCIAS DE ARMAZENAMENTO
-- =========================================================
-- Guarda recomendacoes e fontes documentais associadas
-- a cada local de armazenamento.
--
-- CREATE TABLE IF NOT EXISTS preserva dados existentes.
-- =========================================================

CREATE TABLE IF NOT EXISTS ReferenciaArmazenamento (

    referencia_ID INT UNSIGNED NOT NULL AUTO_INCREMENT,

    local_ID INT UNSIGNED NOT NULL,

    entidade VARCHAR(150) NOT NULL,

    titulo VARCHAR(255) NOT NULL,

    url VARCHAR(1000) NOT NULL,

    secao VARCHAR(150) DEFAULT NULL,

    recomendacao TEXT NOT NULL,

    data_consulta DATE NOT NULL,

    PRIMARY KEY (referencia_ID),

    KEY idx_referencia_local (local_ID),

    CONSTRAINT fk_referencia_local
        FOREIGN KEY (local_ID)
        REFERENCES LocalArmazenamento(local_ID)
        ON DELETE CASCADE
        ON UPDATE CASCADE

) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_0900_ai_ci;

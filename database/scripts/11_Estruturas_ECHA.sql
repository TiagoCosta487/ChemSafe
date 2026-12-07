
USE chemsafe;

-- =========================================================
-- CHEMSAFE | 11 - ESTRUTURAS DE DADOS ECHA
-- =========================================================
-- Estruturas utilizadas pela importacao das listas ECHA:
-- SVHC, Lista de Autorizacao e Lista de Restricoes.
--
-- CREATE TABLE IF NOT EXISTS preserva tabelas existentes.
-- =========================================================


-- 1. SUBSTANCIAS QUE SUSCITAM ELEVADA PREOCUPACAO (SVHC)

CREATE TABLE IF NOT EXISTS ProdutoSVHC (

    produtoSVHC_ID BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,

    produto_ID INT UNSIGNED NOT NULL,

    nome_substancia VARCHAR(500) NOT NULL,

    numero_EC VARCHAR(30) DEFAULT NULL,

    CAS VARCHAR(30) DEFAULT NULL,

    data_inclusao DATE DEFAULT NULL,

    motivo_inclusao TEXT,

    decisao_url VARCHAR(1000) DEFAULT NULL,

    fonte VARCHAR(500) NOT NULL,

    data_validacao DATE NOT NULL,

    PRIMARY KEY (produtoSVHC_ID),

    UNIQUE KEY uq_produto_svhc
        (produto_ID, nome_substancia),

    CONSTRAINT fk_produto_svhc
        FOREIGN KEY (produto_ID)
        REFERENCES ProdutoQuimico(produto_ID)

) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_0900_ai_ci;


-- 2. SUBSTANCIAS SUJEITAS A AUTORIZACAO

CREATE TABLE IF NOT EXISTS ProdutoAutorizacao (

    produtoAutorizacao_ID BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,

    produto_ID INT UNSIGNED NOT NULL,

    nome_substancia VARCHAR(500) NOT NULL,

    descricao TEXT,

    numero_EC VARCHAR(30) DEFAULT NULL,

    CAS VARCHAR(30) DEFAULT NULL,

    numero_entrada VARCHAR(10) NOT NULL,

    ultima_data_pedido DATE DEFAULT NULL,

    data_sunset DATE DEFAULT NULL,

    motivo_inclusao TEXT,

    fonte VARCHAR(500) NOT NULL,

    data_validacao DATE NOT NULL,

    PRIMARY KEY (produtoAutorizacao_ID),

    UNIQUE KEY uq_produto_autorizacao
        (produto_ID, numero_entrada),

    CONSTRAINT fk_produto_autorizacao
        FOREIGN KEY (produto_ID)
        REFERENCES ProdutoQuimico(produto_ID)

) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_0900_ai_ci;


-- 3. SUBSTANCIAS SUJEITAS A RESTRICOES

CREATE TABLE IF NOT EXISTS ProdutoRestricao (

    produtoRestricao_ID BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,

    produto_ID INT UNSIGNED NOT NULL,

    nome_substancia VARCHAR(500) NOT NULL,

    descricao TEXT,

    numero_EC VARCHAR(30) DEFAULT NULL,

    CAS VARCHAR(30) DEFAULT NULL,

    numero_entrada VARCHAR(10) NOT NULL,

    condicoes_url VARCHAR(1000) DEFAULT NULL,

    fonte VARCHAR(500) NOT NULL,

    data_validacao DATE NOT NULL,

    PRIMARY KEY (produtoRestricao_ID),

    UNIQUE KEY uq_produto_restricao
        (produto_ID, numero_entrada),

    CONSTRAINT fk_produto_restricao
        FOREIGN KEY (produto_ID)
        REFERENCES ProdutoQuimico(produto_ID)
        ON DELETE CASCADE

) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_0900_ai_ci;

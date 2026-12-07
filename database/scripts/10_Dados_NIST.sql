
USE chemsafe;

-- =========================================================
-- CHEMSAFE
-- 10 - Integração com o NIST Chemistry WebBook (SRD 69)
-- =========================================================
--
-- ProdutoNIST:
-- Associa um produto do ChemSafe ao registo do NIST.
--
-- PropriedadeNIST:
-- Guarda as propriedades físico-químicas importadas,
-- incluindo valores, unidades e referências.
--
-- IMPORTANTE:
-- CREATE TABLE IF NOT EXISTS não apaga nem altera
-- tabelas ou registos que já existam.
-- =========================================================

-- =========================================================
-- 1. TABELA ProdutoNIST
-- =========================================================

CREATE TABLE IF NOT EXISTS ProdutoNIST (

    nist_ID INT UNSIGNED NOT NULL AUTO_INCREMENT,

    produto_ID INT UNSIGNED NOT NULL,

    identificador_NIST VARCHAR(40) DEFAULT NULL,

    nome_NIST VARCHAR(255) DEFAULT NULL,

    formula_NIST VARCHAR(100) DEFAULT NULL,

    massa_molar_NIST DECIMAL(14,6) DEFAULT NULL,

    inchi TEXT DEFAULT NULL,

    inchikey VARCHAR(100) DEFAULT NULL,

    url_fonte VARCHAR(1000) NOT NULL,

    data_consulta DATE NOT NULL,

    data_importacao DATETIME NOT NULL
        DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (nist_ID),

    -- Um produto só pode ter um registo principal NIST
    UNIQUE KEY uq_produto_nist (produto_ID),

    KEY idx_identificador_nist (identificador_NIST),

    CONSTRAINT fk_produto_nist_produto
        FOREIGN KEY (produto_ID)
        REFERENCES ProdutoQuimico(produto_ID)
        ON UPDATE CASCADE
        ON DELETE CASCADE

) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_0900_ai_ci;

-- =========================================================
-- 2. TABELA PropriedadeNIST
-- =========================================================

CREATE TABLE IF NOT EXISTS PropriedadeNIST (

    propriedade_NIST_ID INT UNSIGNED NOT NULL AUTO_INCREMENT,

    nist_ID INT UNSIGNED NOT NULL,

    secao VARCHAR(100) NOT NULL,

    propriedade VARCHAR(150) NOT NULL,

    valor VARCHAR(150) NOT NULL,

    unidade VARCHAR(60) DEFAULT NULL,

    fase VARCHAR(60) DEFAULT NULL,

    condicoes TEXT DEFAULT NULL,

    metodo VARCHAR(100) DEFAULT NULL,

    referencia TEXT DEFAULT NULL,

    comentario TEXT DEFAULT NULL,

    PRIMARY KEY (propriedade_NIST_ID),

    KEY idx_propriedade_nist (nist_ID),

    KEY idx_nome_propriedade_nist (propriedade),

    CONSTRAINT fk_propriedade_nist_registo
        FOREIGN KEY (nist_ID)
        REFERENCES ProdutoNIST(nist_ID)
        ON UPDATE CASCADE
        ON DELETE CASCADE

) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_0900_ai_ci;

-- =========================================================
-- 3. VERIFICAÇÃO DA ESTRUTURA
-- =========================================================

SELECT
    TABLE_NAME,
    TABLE_ROWS,
    ENGINE,
    TABLE_COLLATION

FROM information_schema.TABLES

WHERE TABLE_SCHEMA = DATABASE()
  AND TABLE_NAME IN (
      'ProdutoNIST',
      'PropriedadeNIST'
  );

-- =========================================================
-- 4. VERIFICAÇÃO DOS REGISTOS IMPORTADOS
-- =========================================================

SELECT
    COUNT(*) AS total_registos_nist
FROM ProdutoNIST;

SELECT
    COUNT(*) AS total_propriedades_nist
FROM PropriedadeNIST;

-- =========================================================
-- 5. VERIFICAÇÃO DE ASSOCIAÇÕES
-- =========================================================

SELECT
    p.produto_ID,
    p.nome_comum,
    n.nist_ID,
    n.identificador_NIST,
    n.nome_NIST,
    COUNT(pr.propriedade_NIST_ID) AS total_propriedades

FROM ProdutoNIST AS n

INNER JOIN ProdutoQuimico AS p
    ON p.produto_ID = n.produto_ID

LEFT JOIN PropriedadeNIST AS pr
    ON pr.nist_ID = n.nist_ID

GROUP BY
    p.produto_ID,
    p.nome_comum,
    n.nist_ID,
    n.identificador_NIST,
    n.nome_NIST

ORDER BY p.nome_comum;
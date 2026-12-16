
USE chemsafe;

-- =========================================================
-- CHEMSAFE
-- 10 - ESTRUTURAS DE INTEGRAÇÃO COM O NIST
-- Fonte: NIST Chemistry WebBook (SRD 69)
-- Compatibilidade: MySQL 8.0+
-- =========================================================
--
-- Este ficheiro cria as estruturas utilizadas para
-- relacionar os produtos químicos do ChemSafe com os
-- registos disponibilizados pelo NIST.
--
-- A integração está organizada em duas tabelas:
--
-- 1. ProdutoNIST
--    Guarda a associação entre um produto do ChemSafe
--    e o respetivo registo de identificação no NIST.
--
-- 2. PropriedadeNIST
--    Permite guardar propriedades físico-químicas
--    associadas ao registo NIST, incluindo o respetivo
--    valor, unidade, fase e condições de determinação.
--
-- Relação:
--    ProdutoQuimico 1 ---- 0..1 ProdutoNIST
--    ProdutoNIST    1 ---- 0..N PropriedadeNIST
--
-- A chave única sobre ProdutoNIST.produto_ID impede que
-- o mesmo produto tenha mais do que um registo principal
-- NIST associado.
--
-- A chave estrangeira de PropriedadeNIST garante que
-- cada propriedade pertence a um registo NIST existente.
--
-- IMPORTANTE:
-- CREATE TABLE IF NOT EXISTS não atualiza tabelas que
-- já existam. Este ficheiro destina-se à instalação da
-- estrutura numa base de dados nova.
-- =========================================================


-- =========================================================
-- 1. TABELA ProdutoNIST
-- =========================================================
--
-- Esta tabela estabelece a ligação entre o catálogo
-- de substâncias do ChemSafe e um identificador do NIST.
--
-- Os campos de identificação e as propriedades gerais
-- permitem conservar informação essencial do registo
-- externo e a respetiva proveniência.
--
-- A associação é opcional para cada produto químico,
-- mas, quando existe, é única.
-- =========================================================

CREATE TABLE IF NOT EXISTS ProdutoNIST (

    nist_ID INT UNSIGNED NOT NULL AUTO_INCREMENT,

    produto_ID INT UNSIGNED NOT NULL,

    -- Identificador do registo no NIST Chemistry WebBook
    identifier_NIST VARCHAR(40) DEFAULT NULL,

    -- Designação e fórmula apresentadas pela fonte
    nome_NIST VARCHAR(255) DEFAULT NULL,
    formula_NIST VARCHAR(100) DEFAULT NULL,

    -- Massa molar comunicada pelo registo NIST
    massa_molar_NIST DECIMAL(14,6) DEFAULT NULL,

    -- Identificadores estruturais da substância
    inchi TEXT DEFAULT NULL,
    inchikey VARCHAR(100) DEFAULT NULL,

    -- Proveniência e rastreabilidade da consulta
    url_fonte VARCHAR(1000) NOT NULL,
    data_consulta DATE NOT NULL,
    data_importacao DATETIME NOT NULL
        DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (nist_ID),

    -- Garante uma única associação NIST principal
    -- por produto do catálogo ChemSafe.
    UNIQUE KEY uq_produto_nist (produto_ID),

    -- Facilita a pesquisa pelo identificador externo.
    KEY idx_identificador_nist (identifier_NIST),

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
--
-- Um registo NIST pode apresentar várias propriedades.
-- Por esse motivo, esta tabela mantém uma relação
-- de um-para-muitos com ProdutoNIST.
--
-- Os valores são armazenados como texto para permitir
-- representar resultados com diferentes formatos,
-- unidades e condições experimentais.
--
-- A interpretação de cada valor deve considerar,
-- sempre que disponível, a respetiva unidade, fase,
-- método e condições de determinação.
-- =========================================================

CREATE TABLE IF NOT EXISTS PropriedadeNIST (

    propriedade_NIST_ID BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,

    nist_ID INT UNSIGNED NOT NULL,

    -- Organização da propriedade na fonte externa
    secao VARCHAR(100) NOT NULL,
    propriedade VARCHAR(150) NOT NULL,

    -- Valor e contexto físico-químico
    valor VARCHAR(150) NOT NULL,
    unidade VARCHAR(60) DEFAULT NULL,
    fase VARCHAR(60) DEFAULT NULL,
    condicoes TEXT DEFAULT NULL,

    -- Informação metodológica e documental
    metodo VARCHAR(100) DEFAULT NULL,
    referencia TEXT DEFAULT NULL,
    comentario TEXT DEFAULT NULL,

    PRIMARY KEY (propriedade_NIST_ID),

    -- Índice para localizar as propriedades de um registo.
    KEY idx_propriedade_nist (nist_ID),

    -- Índice para pesquisar pelo nome da propriedade.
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
--
-- Apresenta informação sobre as duas tabelas.
-- TABLE_ROWS é um valor estimado pelo InnoDB e não deve
-- ser interpretado como uma contagem exata de registos.
-- =========================================================

SELECT
    TABLE_NAME,
    ENGINE,
    TABLE_COLLATION
FROM information_schema.TABLES
WHERE TABLE_SCHEMA = DATABASE()
  AND TABLE_NAME IN (
      'ProdutoNIST',
      'PropriedadeNIST'
  )
ORDER BY TABLE_NAME;


-- =========================================================
-- 4. VERIFICAÇÃO DOS REGISTOS
-- =========================================================
--
-- Permite consultar o número de associações NIST
-- e de propriedades armazenadas.
-- =========================================================

SELECT
    COUNT(*) AS total_registos_nist
FROM ProdutoNIST;

SELECT
    COUNT(*) AS total_propriedades_nist
FROM PropriedadeNIST;


-- =========================================================
-- 5. VERIFICAÇÃO DAS ASSOCIAÇÕES
-- =========================================================
--
-- Apresenta os produtos do ChemSafe associados a registos
-- NIST e o número de propriedades guardadas para cada um.
--
-- LEFT JOIN permite incluir registos NIST mesmo quando
-- ainda não existem propriedades adicionais associadas.
-- =========================================================

SELECT
    p.produto_ID,
    p.nome_comum,
    n.nist_ID,
    n.identifier_NIST,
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
    n.identifier_NIST,
    n.nome_NIST
ORDER BY p.nome_comum;

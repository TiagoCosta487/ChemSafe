
USE chemsafe;

-- =========================================================
-- CHEMSAFE
-- 11 - ESTRUTURAS DE DADOS REGULATÓRIOS DA ECHA
-- =========================================================
--
-- FINALIDADE
-- Criar as estruturas que permitem associar produtos do
-- catálogo ChemSafe a informação proveniente de três listas
-- regulatórias da Agência Europeia dos Produtos Químicos
-- (ECHA):
--
--   1. Lista de substâncias que suscitam elevada preocupação
--      (SVHC - Candidate List);
--   2. Lista de substâncias sujeitas a autorização
--      (Authorisation List - Annex XIV);
--   3. Lista de substâncias sujeitas a restrições
--      (Restriction List - Annex XVII).
--
-- MODELO DE DADOS
-- Cada registo representa uma associação entre um produto
-- do catálogo e uma entrada de informação regulatória.
-- Os campos fonte e data_validacao permitem identificar
-- a origem documental e a data em que a informação foi
-- consultada ou validada.
--
-- LIMITAÇÃO
-- A existência de um registo nestas tabelas não significa,
-- por si só, que o produto esteja automaticamente proibido
-- ou que qualquer utilização seja ilegal. A interpretação
-- depende da entrada regulatória, da substância, da utilização
-- e das condições aplicáveis.
--
-- IMPORTANTE
-- CREATE TABLE IF NOT EXISTS não altera tabelas existentes.
-- Este script cria as estruturas em instalações novas, mas
-- não funciona como mecanismo de migração de uma estrutura
-- já instalada.
-- =========================================================


-- =========================================================
-- 1. PRODUTOS ASSOCIADOS À LISTA SVHC
-- =========================================================
-- Regista a associação entre um produto do catálogo e uma
-- substância identificada na Candidate List da ECHA.
--
-- O par produto_ID + nome_substancia é único para evitar
-- a repetição da mesma associação no catálogo.
-- =========================================================

CREATE TABLE IF NOT EXISTS ProdutoSVHC (

    produtoSVHC_ID BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,

    produto_ID INT UNSIGNED NOT NULL,

    nome_substancia VARCHAR(500) NOT NULL,

    numero_EC VARCHAR(30) DEFAULT NULL,

    CAS VARCHAR(30) DEFAULT NULL,

    data_inclusao DATE DEFAULT NULL,

    motivo_inclusao TEXT,

    decisao_url VARCHAR(1000) DEFAULT NULL,

    -- Identificação da fonte documental consultada.
    fonte VARCHAR(500) NOT NULL,

    -- Data de consulta ou validação do registo.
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


-- =========================================================
-- 2. PRODUTOS ASSOCIADOS À LISTA DE AUTORIZAÇÃO
-- =========================================================
-- Regista as substâncias sujeitas ao regime de autorização.
--
-- O numero_entrada identifica a entrada correspondente na
-- lista regulatória. A unicidade é garantida em conjunto
-- com o produto do catálogo.
--
-- As datas permitem guardar marcos temporais relevantes
-- para a entrada regulatória, quando disponibilizados.
-- =========================================================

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


-- =========================================================
-- 3. PRODUTOS ASSOCIADOS À LISTA DE RESTRIÇÕES
-- =========================================================
-- Regista as substâncias abrangidas por entradas do Anexo XVII.
--
-- O numero_entrada identifica a entrada regulatória e
-- condicoes_url permite guardar uma ligação para as condições
-- específicas associadas à restrição.
--
-- Nesta tabela, a eliminação de um produto do catálogo
-- elimina também os respetivos registos de restrição,
-- devido à utilização de ON DELETE CASCADE.
-- =========================================================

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


-- =========================================================
-- 4. VERIFICAÇÃO DAS ESTRUTURAS
-- =========================================================
-- Consultas de leitura para confirmar a criação das tabelas,
-- os respetivos campos e as relações com ProdutoQuimico.
-- =========================================================

DESCRIBE ProdutoSVHC;
DESCRIBE ProdutoAutorizacao;
DESCRIBE ProdutoRestricao;

-- Verificar chaves, índices e restrições UNIQUE.
SHOW INDEX FROM ProdutoSVHC;
SHOW INDEX FROM ProdutoAutorizacao;
SHOW INDEX FROM ProdutoRestricao;

-- Confirmar as chaves estrangeiras das três tabelas.
SELECT
    kcu.TABLE_NAME,
    kcu.CONSTRAINT_NAME,
    kcu.COLUMN_NAME,
    kcu.REFERENCED_TABLE_NAME,
    kcu.REFERENCED_COLUMN_NAME,
    rc.DELETE_RULE,
    rc.UPDATE_RULE
FROM information_schema.KEY_COLUMN_USAGE AS kcu
INNER JOIN information_schema.REFERENTIAL_CONSTRAINTS AS rc
    ON rc.CONSTRAINT_SCHEMA = kcu.CONSTRAINT_SCHEMA
   AND rc.CONSTRAINT_NAME = kcu.CONSTRAINT_NAME
WHERE kcu.CONSTRAINT_SCHEMA = DATABASE()
  AND kcu.TABLE_NAME IN (
      'ProdutoSVHC',
      'ProdutoAutorizacao',
      'ProdutoRestricao'
  )
  AND kcu.REFERENCED_TABLE_NAME IS NOT NULL
ORDER BY kcu.TABLE_NAME, kcu.CONSTRAINT_NAME;

-- Contar os registos existentes em cada categoria.
SELECT 'SVHC' AS categoria, COUNT(*) AS total
FROM ProdutoSVHC

UNION ALL

SELECT 'Autorização', COUNT(*)
FROM ProdutoAutorizacao

UNION ALL

SELECT 'Restrição', COUNT(*)
FROM ProdutoRestricao;

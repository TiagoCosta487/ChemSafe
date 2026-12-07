
-- =====================================================
-- CHEMSAFE
-- 01 - CRIACAO DA ESTRUTURA PRINCIPAL
-- =====================================================
--
-- Este documento cria as 11 entidades fundamentais
-- do modelo de dados do ChemSafe.
--
-- As tabelas complementares, como PubChem, NIST e
-- ECHA, sao criadas em scripts posteriores.
--
-- IMPORTANTE:
-- Destinado a uma base de dados nova.
-- Nao elimina tabelas nem dados existentes.
--
-- =====================================================

CREATE DATABASE IF NOT EXISTS chemsafe
CHARACTER SET utf8mb4
COLLATE utf8mb4_0900_ai_ci;

USE chemsafe;

-- =====================================================
-- 1. CONTA
-- =====================================================

CREATE TABLE Conta (
    conta_ID INT UNSIGNED AUTO_INCREMENT,
    email VARCHAR(254) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    papel ENUM('utilizador', 'administrador') NOT NULL,
    data_criacao DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (conta_ID),
    UNIQUE KEY uk_conta_email (email)
) ENGINE=InnoDB;

-- =====================================================
-- 2. PERFIL
-- =====================================================

CREATE TABLE Perfil (
    perfil_ID INT UNSIGNED AUTO_INCREMENT,
    conta_ID INT UNSIGNED NOT NULL,
    nome_utilizador VARCHAR(100) NOT NULL,
    avatar VARCHAR(500),
    idioma VARCHAR(10) NOT NULL,

    PRIMARY KEY (perfil_ID),
    UNIQUE KEY uk_perfil_conta (conta_ID),

    CONSTRAINT fk_perfil_conta
        FOREIGN KEY (conta_ID)
        REFERENCES Conta(conta_ID)
) ENGINE=InnoDB;

-- =====================================================
-- 3. PRODUTO QUIMICO
-- =====================================================

CREATE TABLE ProdutoQuimico (
    produto_ID INT UNSIGNED AUTO_INCREMENT,
    nome_comum VARCHAR(200) NOT NULL,
    nome_IUPAC VARCHAR(255),
    CAS VARCHAR(30),
    pubchem_ID INT UNSIGNED,
    formula_quimica VARCHAR(100) NOT NULL,
    massa_molar DECIMAL(12,6) NOT NULL,
    massa_volumica DECIMAL(12,6),
    estado_fisico ENUM('solido', 'liquido', 'gasoso') NOT NULL,
    ativo BOOLEAN NOT NULL DEFAULT TRUE,

    PRIMARY KEY (produto_ID),
    UNIQUE KEY uk_produto_CAS (CAS),
    UNIQUE KEY uk_produto_pubchem (pubchem_ID)
) ENGINE=InnoDB;

-- =====================================================
-- 4. LISTA
-- =====================================================

CREATE TABLE Lista (
    lista_ID INT UNSIGNED AUTO_INCREMENT,
    conta_ID INT UNSIGNED NOT NULL,
    nome VARCHAR(150) NOT NULL,
    descricao TEXT,
    data_criacao DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    cor VARCHAR(20) NOT NULL DEFAULT '#2F855A',

    PRIMARY KEY (lista_ID),
    UNIQUE KEY uk_lista_conta_nome (conta_ID, nome),

    CONSTRAINT fk_lista_conta
        FOREIGN KEY (conta_ID)
        REFERENCES Conta(conta_ID)
) ENGINE=InnoDB;

-- =====================================================
-- 5. PERIGO
-- =====================================================

CREATE TABLE Perigo (
    perigo_ID INT UNSIGNED AUTO_INCREMENT,
    codigo_H VARCHAR(10) NOT NULL,
    classe_perigo VARCHAR(150) NOT NULL,
    categoria_perigo VARCHAR(50) NOT NULL,
    pictograma_GHS VARCHAR(100),
    palavra_sinal VARCHAR(20),
    descricao TEXT NOT NULL,

    PRIMARY KEY (perigo_ID),
    UNIQUE KEY uk_perigo_codigo (codigo_H)
) ENGINE=InnoDB;

-- =====================================================
-- 6. LOCAL DE ARMAZENAMENTO
-- =====================================================

CREATE TABLE LocalArmazenamento (
    local_ID INT UNSIGNED AUTO_INCREMENT,
    nome VARCHAR(150) NOT NULL,
    tipo_local VARCHAR(100) NOT NULL,
    capacidade_maxima DECIMAL(12,3),
    temperatura_min DECIMAL(8,2),
    temperatura_max DECIMAL(8,2),
    descricao TEXT,
    local_pai_ID INT UNSIGNED,
    unidade_capacidade VARCHAR(30),

    PRIMARY KEY (local_ID),
    UNIQUE KEY uk_local_nome (nome),
    KEY idx_local_pai (local_pai_ID),

    CONSTRAINT fk_local_pai
        FOREIGN KEY (local_pai_ID)
        REFERENCES LocalArmazenamento(local_ID),

    CONSTRAINT chk_temperaturas CHECK (
        temperatura_min IS NULL
        OR temperatura_max IS NULL
        OR temperatura_min <= temperatura_max
    )
) ENGINE=InnoDB;

-- =====================================================
-- 7. LISTA PRODUTO
-- =====================================================

CREATE TABLE ListaProduto (
    lista_ID INT UNSIGNED NOT NULL,
    produto_ID INT UNSIGNED NOT NULL,
    data_adicao DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (lista_ID, produto_ID),
    KEY idx_listaproduto_produto (produto_ID),

    CONSTRAINT fk_listaproduto_lista
        FOREIGN KEY (lista_ID)
        REFERENCES Lista(lista_ID)
        ON DELETE CASCADE,

    CONSTRAINT fk_listaproduto_produto
        FOREIGN KEY (produto_ID)
        REFERENCES ProdutoQuimico(produto_ID)
) ENGINE=InnoDB;

-- =====================================================
-- 8. PRODUTO PERIGO
-- =====================================================

CREATE TABLE ProdutoPerigo (
    produtoPerigo_ID BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    produto_ID INT UNSIGNED NOT NULL,
    perigo_ID INT UNSIGNED NOT NULL,
    classe_perigo VARCHAR(150),
    categoria_perigo VARCHAR(50),
    tipo_classificacao VARCHAR(30) NOT NULL DEFAULT 'outra',
    fonte VARCHAR(500) NOT NULL,
    ATP VARCHAR(20),
    data_inicio DATE,
    data_fim DATE,
    data_validacao DATE NOT NULL,

    PRIMARY KEY (produtoPerigo_ID),
    KEY idx_produtoperigo_produto (produto_ID),
    KEY idx_produtoperigo_perigo (perigo_ID),

    CONSTRAINT fk_produtoperigo_produto
        FOREIGN KEY (produto_ID)
        REFERENCES ProdutoQuimico(produto_ID),

    CONSTRAINT fk_produtoperigo_perigo
        FOREIGN KEY (perigo_ID)
        REFERENCES Perigo(perigo_ID)
) ENGINE=InnoDB;

-- =====================================================
-- 9. ARMAZENAMENTO
-- =====================================================

CREATE TABLE Armazenamento (
    armazenamento_ID INT UNSIGNED AUTO_INCREMENT,
    produto_ID INT UNSIGNED NOT NULL,
    local_ID INT UNSIGNED NOT NULL,
    quantidade DECIMAL(12,3) NOT NULL,
    unidade VARCHAR(30) NOT NULL,
    data_registo DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    data_validade DATE,

    PRIMARY KEY (armazenamento_ID),
    UNIQUE KEY uk_armazenamento_produto_local (produto_ID, local_ID),
    KEY idx_armazenamento_local (local_ID),

    CONSTRAINT fk_armazenamento_produto
        FOREIGN KEY (produto_ID)
        REFERENCES ProdutoQuimico(produto_ID),

    CONSTRAINT fk_armazenamento_local
        FOREIGN KEY (local_ID)
        REFERENCES LocalArmazenamento(local_ID),

    CONSTRAINT chk_quantidade CHECK (quantidade >= 0)
) ENGINE=InnoDB;

-- =====================================================
-- 10. FICHA DE SEGURANCA
-- =====================================================

CREATE TABLE FichaSeguranca (
    ficha_ID INT UNSIGNED AUTO_INCREMENT,
    produto_ID INT UNSIGNED NOT NULL,
    versao VARCHAR(50) NOT NULL,
    data_emissao DATE NOT NULL,
    data_revisao DATE,
    idioma VARCHAR(10) NOT NULL,
    fornecedor VARCHAR(150) NOT NULL,
    documento VARCHAR(500) NOT NULL,

    PRIMARY KEY (ficha_ID),
    UNIQUE KEY uk_ficha_versao (
        produto_ID,
        fornecedor,
        versao,
        idioma
    ),

    CONSTRAINT fk_ficha_produto
        FOREIGN KEY (produto_ID)
        REFERENCES ProdutoQuimico(produto_ID),

    CONSTRAINT chk_datas_ficha CHECK (
        data_revisao IS NULL
        OR data_revisao >= data_emissao
    )
) ENGINE=InnoDB;

-- =====================================================
-- 11. INCOMPATIBILIDADE
-- =====================================================

CREATE TABLE Incompatibilidade (
    incompatibilidade_ID INT UNSIGNED AUTO_INCREMENT,
    produto_A_ID INT UNSIGNED NOT NULL,
    produto_B_ID INT UNSIGNED NOT NULL,
    motivo TEXT NOT NULL,
    fonte VARCHAR(500) NOT NULL,
    data_validacao DATE,

    PRIMARY KEY (incompatibilidade_ID),
    UNIQUE KEY uk_incompatibilidade_par (produto_A_ID, produto_B_ID),
    KEY idx_incompatibilidade_B (produto_B_ID),

    CONSTRAINT fk_incomp_produto_A
        FOREIGN KEY (produto_A_ID)
        REFERENCES ProdutoQuimico(produto_ID),

    CONSTRAINT fk_incomp_produto_B
        FOREIGN KEY (produto_B_ID)
        REFERENCES ProdutoQuimico(produto_ID),

    CONSTRAINT chk_incomp_produtos
        CHECK (produto_A_ID < produto_B_ID)
) ENGINE=InnoDB;

-- =====================================================
-- FIM DA CRIACAO DAS 11 ENTIDADES FUNDAMENTAIS
-- =====================================================
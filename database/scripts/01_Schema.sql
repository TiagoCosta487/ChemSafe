
-- =====================================================
-- CHEMSAFE
-- 01 - ESTRUTURA PRINCIPAL DA BASE DE DADOS
-- MySQL 8.0+
-- =====================================================
--
-- Cria as 11 tabelas fundamentais do ChemSafe.
-- As tabelas complementares PubChem, NIST, ECHA e
-- referencias de armazenamento sao criadas nos scripts
-- seguintes.
--
-- Destinado a uma instalacao nova.
-- Nao utilizar para reconstruir uma base de dados
-- que ja contenha dados.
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
    idioma VARCHAR(10) NOT NULL DEFAULT 'pt',

    PRIMARY KEY (perfil_ID),
    UNIQUE KEY uk_perfil_conta (conta_ID),

    CONSTRAINT fk_perfil_conta
        FOREIGN KEY (conta_ID)
        REFERENCES Conta(conta_ID)
        ON DELETE CASCADE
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
    ativo TINYINT(1) NOT NULL DEFAULT 1,
    unidade_massa_volumica VARCHAR(20) NOT NULL DEFAULT 'g/cm³',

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
        ON DELETE CASCADE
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
    data_validacao DATE,
    estado_validacao ENUM(
        'por_verificar',
        'validada',
        'rejeitada'
    ) DEFAULT 'por_verificar',

    PRIMARY KEY (produtoPerigo_ID),
    KEY idx_produtoperigo_produto (produto_ID),
    KEY idx_produtoperigo_perigo (perigo_ID),

    CONSTRAINT fk_produtoperigo_produto
        FOREIGN KEY (produto_ID)
        REFERENCES ProdutoQuimico(produto_ID),

    CONSTRAINT fk_produtoperigo_perigo
        FOREIGN KEY (perigo_ID)
        REFERENCES Perigo(perigo_ID),

    CONSTRAINT chk_produtoperigo_datas CHECK (
        data_fim IS NULL
        OR data_inicio IS NULL
        OR data_fim >= data_inicio
    )
) ENGINE=InnoDB;

-- =====================================================
-- 9. ARMAZENAMENTO
-- =====================================================

CREATE TABLE Armazenamento (
    armazenamento_ID INT UNSIGNED AUTO_INCREMENT,
    produto_ID INT UNSIGNED NOT NULL,
    local_ID INT UNSIGNED NOT NULL,
    conta_ID INT UNSIGNED,
    quantidade DECIMAL(12,3) NOT NULL,
    unidade VARCHAR(30) NOT NULL,
    data_registo DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    data_validade DATE,

    PRIMARY KEY (armazenamento_ID),
    UNIQUE KEY uk_armazenamento_produto_local (
        produto_ID,
        local_ID
    ),
    KEY idx_armazenamento_local (local_ID),
    KEY idx_armazenamento_conta_ID (conta_ID),

    CONSTRAINT fk_armazenamento_produto
        FOREIGN KEY (produto_ID)
        REFERENCES ProdutoQuimico(produto_ID),

    CONSTRAINT fk_armazenamento_local
        FOREIGN KEY (local_ID)
        REFERENCES LocalArmazenamento(local_ID),

    CONSTRAINT fk_armazenamento_conta
        FOREIGN KEY (conta_ID)
        REFERENCES Conta(conta_ID)
        ON DELETE SET NULL,

    CONSTRAINT chk_quantidade CHECK (quantidade >= 0)
) ENGINE=InnoDB;

-- =====================================================
-- 10. FICHA DE SEGURANCA
-- =====================================================

CREATE TABLE FichaSeguranca (
    ficha_ID INT UNSIGNED AUTO_INCREMENT,
    produto_ID INT UNSIGNED NOT NULL,
    versao VARCHAR(50) NOT NULL,
    data_emissao DATE,
    data_revisao DATE,
    idioma VARCHAR(10) NOT NULL,
    fornecedor VARCHAR(150) NOT NULL,
    documento VARCHAR(500) NOT NULL,

    ambito_aplicacao ENUM(
        'substancia_pura',
        'solucao',
        'mistura',
        'nao_determinado'
    ) NOT NULL DEFAULT 'nao_determinado',

    concentracao DECIMAL(10,4),
    unidade_concentracao VARCHAR(30),
    pureza DECIMAL(8,4),
    forma_apresentacao VARCHAR(150),

    estado_validacao ENUM(
        'por_verificar',
        'validada',
        'rejeitada'
    ) NOT NULL DEFAULT 'por_verificar',

    url_fonte VARCHAR(1000),
    data_consulta DATE,
    observacoes_aplicabilidade TEXT,

    validada_por INT UNSIGNED,
    data_validacao DATETIME,
    observacoes_validacao TEXT,
    versao_anterior_ID INT UNSIGNED,

    PRIMARY KEY (ficha_ID),
    KEY idx_fichaseguranca_produto (produto_ID),
    KEY idx_fichaseguranca_validada_por (validada_por),
    KEY idx_fichaseguranca_versao_anterior (versao_anterior_ID),

    CONSTRAINT fk_ficha_produto
        FOREIGN KEY (produto_ID)
        REFERENCES ProdutoQuimico(produto_ID),

    CONSTRAINT fk_ficha_validada_por
        FOREIGN KEY (validada_por)
        REFERENCES Conta(conta_ID)
        ON DELETE SET NULL,

    CONSTRAINT fk_ficha_versao_anterior
        FOREIGN KEY (versao_anterior_ID)
        REFERENCES FichaSeguranca(ficha_ID)
        ON DELETE SET NULL,

    CONSTRAINT chk_datas_ficha CHECK (
        data_emissao IS NULL
        OR data_revisao IS NULL
        OR data_revisao >= data_emissao
    ),

    CONSTRAINT chk_ficha_pureza CHECK (
        pureza IS NULL
        OR (pureza >= 0 AND pureza <= 100)
    ),

    CONSTRAINT chk_ficha_concentracao CHECK (
        concentracao IS NULL
        OR concentracao >= 0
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

    classificacao_fonte ENUM(
        'incompatible',
        'caution',
        'compatible',
        'unknown'
    ) NOT NULL DEFAULT 'unknown',

    ambito_produto_A ENUM(
        'substancia_pura',
        'solucao',
        'mistura',
        'nao_determinado'
    ) NOT NULL DEFAULT 'nao_determinado',

    ambito_produto_B ENUM(
        'substancia_pura',
        'solucao',
        'mistura',
        'nao_determinado'
    ) NOT NULL DEFAULT 'nao_determinado',

    estado_validacao ENUM(
        'por_verificar',
        'validada',
        'rejeitada'
    ) NOT NULL DEFAULT 'por_verificar',

    PRIMARY KEY (incompatibilidade_ID),

    UNIQUE KEY uk_incompatibilidade_par_fonte (
        produto_A_ID,
        produto_B_ID,
        fonte
    ),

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
-- FIM DO ESQUEMA PRINCIPAL
-- =====================================================


USE chemsafe;

-- =========================================================
-- CHEMSAFE
-- 08 - Estrutura de importação de candidatos do PubChem
-- =========================================================
--
-- Esta tabela armazena temporariamente os compostos obtidos
-- através do PubChem, antes da sua aprovação administrativa.
--
-- Estados possíveis:
--   pendente  - aguarda decisão do administrador;
--   aceite    - candidato aprovado;
--   rejeitado - candidato recusado.
--
-- A aprovação e a rejeição são geridas pelo backend.
-- Este script apenas prepara a estrutura da tabela.
-- =========================================================


CREATE TABLE IF NOT EXISTS CandidatoPubChem (

    -- Identificação do candidato
    candidato_ID INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    -- Identificação e informação química proveniente do PubChem
    pubchem_CID INT UNSIGNED NOT NULL,
    nome_comum VARCHAR(255) NOT NULL,
    nome_IUPAC VARCHAR(500),
    CAS VARCHAR(30),
    formula_quimica VARCHAR(100),

    -- Propriedades físico-químicas
    massa_molar DECIMAL(12,6),
    massa_volumica DECIMAL(12,6),
    estado_fisico VARCHAR(30),

    -- Estado do processo de aprovação
    estado ENUM(
        'pendente',
        'aceite',
        'rejeitado'
    ) NOT NULL DEFAULT 'pendente',

    -- Justificação da rejeição, quando aplicável
    motivo_rejeicao TEXT,

    -- Administrador responsável pela decisão
    administrador_ID INT UNSIGNED,
    data_decisao DATETIME,

    -- Produto criado no catálogo após aprovação
    produto_ID INT UNSIGNED,

    -- Datas para rastreabilidade da importação
    data_consulta DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    ultima_atualizacao DATETIME NOT NULL
        DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    -- Dados originais recebidos da fonte externa
    dados_originais JSON,

    -- Evita importar repetidamente o mesmo composto
    UNIQUE (pubchem_CID),

    -- Relação com a conta do administrador
    CONSTRAINT fk_candidato_administrador
        FOREIGN KEY (administrador_ID)
        REFERENCES Conta(conta_ID)
        ON DELETE SET NULL
        ON UPDATE CASCADE,

    -- Relação com o produto criado após aprovação
    CONSTRAINT fk_candidato_produto
        FOREIGN KEY (produto_ID)
        REFERENCES ProdutoQuimico(produto_ID)
        ON DELETE SET NULL
        ON UPDATE CASCADE

) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_0900_ai_ci;
  

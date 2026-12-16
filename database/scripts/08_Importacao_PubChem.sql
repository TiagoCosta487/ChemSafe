
USE chemsafe;

-- =========================================================
-- CHEMSAFE
-- 08 - ESTRUTURA DE IMPORTAÇÃO DE CANDIDATOS DO PUBCHEM
-- =========================================================
--
-- FINALIDADE
-- Esta tabela funciona como uma área intermédia de revisão
-- entre a consulta à fonte externa PubChem e a integração
-- de novos compostos no catálogo principal.
--
-- Os dados recebidos do PubChem não são considerados
-- automaticamente dados definitivos do catálogo. Antes da
-- aprovação, o candidato pode ser analisado e corrigido por
-- um administrador.
--
-- CICLO DE VIDA PREVISTO
--   pendente  - candidato submetido e ainda não decidido;
--   aceite    - candidato aprovado;
--   rejeitado - candidato recusado.
--
-- A alteração do estado e a criação/associação do produto
-- são operações da aplicação (backend), não deste script.
--
-- IMPORTANTE
-- CREATE TABLE IF NOT EXISTS não atualiza uma tabela que
-- já exista. Se a estrutura instalada for diferente, este
-- comando não corrige automaticamente as diferenças.
-- =========================================================


CREATE TABLE IF NOT EXISTS CandidatoPubChem (

    -- Identificador interno do registo de candidatura.
    candidato_ID INT UNSIGNED AUTO_INCREMENT,

    -- Identificador do composto na base de dados PubChem.
    -- A restrição UNIQUE impede a existência de mais do que
    -- um candidato para o mesmo CID nesta tabela.
    pubchem_CID INT UNSIGNED NOT NULL,

    -- Identificação química apresentada para revisão.
    nome_comum VARCHAR(255) NOT NULL,
    nome_IUPAC VARCHAR(500),
    CAS VARCHAR(30),
    formula_quimica VARCHAR(100),

    -- Propriedades físico-químicas recebidas da fonte.
    -- Podem permanecer NULL quando a fonte não disponibiliza
    -- informação suficiente ou quando esta não é aplicável.
    massa_molar DECIMAL(12,6),
    massa_volumica DECIMAL(12,6),
    estado_fisico VARCHAR(30),

    -- Estado do processo de validação administrativa.
    -- O valor inicial pendente impede que a submissão de um
    -- candidato seja confundida com uma aprovação.
    estado ENUM(
        'pendente',
        'aceite',
        'rejeitado'
    ) NOT NULL DEFAULT 'pendente',

    -- Justificação registada quando o candidato é rejeitado.
    -- A aplicação solicita um motivo para a rejeição.
    motivo_rejeicao TEXT,

    -- Conta responsável pela decisão administrativa.
    -- A relação é opcional para preservar o candidato mesmo
    -- que a conta associada venha a ser eliminada.
    administrador_ID INT UNSIGNED,

    -- Momento em que foi tomada a decisão.
    data_decisao DATETIME,

    -- Produto do catálogo associado ao candidato aprovado.
    -- Pode apontar para um produto já existente ou para um
    -- produto criado durante o processo de aprovação.
    produto_ID INT UNSIGNED,

    -- Momento em que os dados foram consultados/submetidos.
    data_consulta DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    -- Atualizado automaticamente pelo MySQL quando o registo
    -- sofre uma alteração.
    ultima_atualizacao DATETIME NOT NULL
        DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    -- Cópia dos dados originais recebidos da fonte externa.
    -- Permite conservar informação que não esteja representada
    -- nas colunas normalizadas desta tabela.
    dados_originais JSON,

    PRIMARY KEY (candidato_ID),

    -- Evita duplicar candidaturas para o mesmo identificador
    -- PubChem, independentemente do nome utilizado na pesquisa.
    UNIQUE KEY uq_candidato_pubchem_CID (pubchem_CID),

    KEY idx_candidato_estado (estado),
    KEY idx_candidato_CAS (CAS),
    KEY idx_candidato_produto (produto_ID),

    CONSTRAINT fk_candidato_administrador
        FOREIGN KEY (administrador_ID)
        REFERENCES Conta(conta_ID)
        ON DELETE SET NULL
        ON UPDATE CASCADE,

    CONSTRAINT fk_candidato_produto
        FOREIGN KEY (produto_ID)
        REFERENCES ProdutoQuimico(produto_ID)
        ON DELETE SET NULL
        ON UPDATE CASCADE

) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_0900_ai_ci;


-- =========================================================
-- VERIFICAÇÃO DA ESTRUTURA
-- =========================================================
-- Estas consultas são apenas de leitura. Permitem confirmar
-- a definição instalada, os índices e as relações externas.
-- =========================================================

-- 1. Colunas, tipos de dados e valores predefinidos.
DESCRIBE CandidatoPubChem;

-- 2. Chaves primárias, índices e restrições UNIQUE.
SHOW INDEX FROM CandidatoPubChem;

-- 3. Restrições de chave estrangeira.
SELECT
    kcu.CONSTRAINT_NAME,
    kcu.COLUMN_NAME,
    kcu.REFERENCED_TABLE_NAME,
    kcu.REFERENCED_COLUMN_NAME
FROM information_schema.KEY_COLUMN_USAGE AS kcu
WHERE kcu.TABLE_SCHEMA = DATABASE()
  AND kcu.TABLE_NAME = 'CandidatoPubChem'
  AND kcu.REFERENCED_TABLE_NAME IS NOT NULL
ORDER BY kcu.CONSTRAINT_NAME;

-- 4. Distribuição dos candidatos por estado.
SELECT
    estado,
    COUNT(*) AS total_candidatos
FROM CandidatoPubChem
GROUP BY estado
ORDER BY estado;

-- 5. Identificação de candidatos sem decisão registada.
-- Um candidato pendente deverá, normalmente, ainda não ter
-- data de decisão nem produto associado.
SELECT
    candidato_ID,
    pubchem_CID,
    nome_comum,
    estado,
    data_decisao,
    produto_ID
FROM CandidatoPubChem
WHERE estado = 'pendente'
ORDER BY data_consulta DESC;

-- 6. Verificação de candidatos aceites sem produto associado.
-- A consulta identifica possíveis situações que merecem
-- análise; não constitui, por si só, uma regra SQL obrigatória.
SELECT
    candidato_ID,
    pubchem_CID,
    nome_comum,
    estado,
    produto_ID
FROM CandidatoPubChem
WHERE estado = 'aceite'
  AND produto_ID IS NULL;

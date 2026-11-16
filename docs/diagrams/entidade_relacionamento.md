# Diagrama Entidade-Relacionamento

É o diagrama que representa a estrutura dos dados e a forma como as entidades se relacionam.

```mermaid
%%{init: {
  'theme': 'base',
  'themeVariables': {
    'background': '#ffffff',
    'primaryColor': '#ffffff',
    'primaryTextColor': '#111827',
    'primaryBorderColor': '#374151',
    'lineColor': '#374151',
    'secondaryColor': '#ffffff',
    'tertiaryColor': '#ffffff'
  }
}}%%

erDiagram

    %% RELACOES ENTRE ENTIDADES

    Conta ||--|| Perfil : "tem"

    Perigo ||--o{ ProdutoPerigo : "classifica"
    ProdutoQuimico ||--o{ ProdutoPerigo : "possui"

    ProdutoQuimico ||--o{ Armazenamento : "e armazenado"
    LocalArmazenamento ||--o{ Armazenamento : "contem"

    ProdutoQuimico ||--o{ FichaSeguranca : "tem"

    ProdutoQuimico ||--o{ Incompatibilidade : "produto A"
    ProdutoQuimico ||--o{ Incompatibilidade : "produto B"

    LocalArmazenamento |o--o{ LocalArmazenamento : "local pai"

    %% ENTIDADES E ATRIBUTOS

    Conta {
        int conta_ID PK
        string email UK
        string password_hash
        string papel
        date data_criacao
    }

    Perfil {
        int perfil_ID PK
        int conta_ID FK, UK
        string nome_utilizador
        string avatar
        string idioma
    }

    ProdutoQuimico {
        int produto_ID PK
        string nome_comum
        string nome_IUPAC
        string CAS UK
        string pubchem_ID UK
        string formula_quimica
        decimal massa_molar
        decimal massa_volumica
        string estado_fisico
    }

    Perigo {
        int perigo_ID PK
        string codigo_H UK
        string classe_perigo
        string categoria_perigo
        string pictograma_GHS
        string palavra_sinal
        string descricao
    }

    ProdutoPerigo {
        int produto_ID PK, FK
        int perigo_ID PK, FK
        string fonte
        date data_validacao
    }

    LocalArmazenamento {
        int local_ID PK
        string nome
        string tipo_local
        decimal capacidade_maxima
        string unidade_capacidade
        decimal temperatura_min
        decimal temperatura_max
        string descricao
        int local_pai_ID FK
    }

    Armazenamento {
        int armazenamento_ID PK
        int produto_ID FK
        int local_ID FK
        decimal quantidade
        string unidade
        date data_registo
        date data_validade
    }

    FichaSeguranca {
        int ficha_ID PK
        int produto_ID FK
        string versao
        date data_emissao
        date data_revisao
        string idioma
        string fornecedor
        string documento
    }

    Incompatibilidade {
        int incompatibilidade_ID PK
        int produto_A_ID FK
        int produto_B_ID FK
        string motivo
        string fonte
        date data_validacao
    }
```

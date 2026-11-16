# Diagrama Entidade-Relacionamento

Este diagrama representa a estrutura da base de dados do ChemSafe, incluindo as entidades, os respetivos atributos, as chaves primárias (PK),
as chaves estrangeiras (FK) e as relações de cardinalidade.


```mermaid
%%{init: {
  "theme": "base",
  "themeVariables": {
    "background": "transparent",
    "primaryColor": "transparent",
    "primaryTextColor": "#000000",
    "primaryBorderColor": "#555555",
    "lineColor": "#555555",
    "secondaryColor": "transparent",
    "tertiaryColor": "transparent"
  }
}}%%

erDiagram

    Conta ||--|| Perfil : "tem"

    ProdutoQuimico ||--o{ ProdutoPerigo : "possui"
    Perigo ||--o{ ProdutoPerigo : "classifica"

    ProdutoQuimico ||--o{ Armazenamento : "registado em"
    LocalArmazenamento ||--o{ Armazenamento : "contem"

    ProdutoQuimico ||--o{ FichaSeguranca : "tem"

    ProdutoQuimico ||--o{ Incompatibilidade : "produto A"
    ProdutoQuimico ||--o{ Incompatibilidade : "produto B"

    LocalArmazenamento |o--o{ LocalArmazenamento : "hierarquia"

    Conta {
        INT conta_ID PK
        VARCHAR email UK
        VARCHAR password_hash
        VARCHAR papel
        DATETIME data_criacao
    }

    Perfil {
        INT perfil_ID PK
        INT conta_ID FK, UK
        VARCHAR nome_utilizador
        VARCHAR avatar
        VARCHAR idioma
    }

    ProdutoQuimico {
        INT produto_ID PK
        VARCHAR nome_comum
        VARCHAR nome_IUPAC
        VARCHAR CAS UK
        INT pubchem_ID UK
        VARCHAR formula_quimica
        DECIMAL massa_molar
        DECIMAL massa_volumica
        VARCHAR estado_fisico
    }

    Perigo {
        INT perigo_ID PK
        VARCHAR codigo_H UK
        VARCHAR classe_perigo
        VARCHAR categoria_perigo
        VARCHAR pictograma_GHS
        VARCHAR palavra_sinal
        TEXT descricao
    }

    ProdutoPerigo {
        INT produto_ID PK, FK
        INT perigo_ID PK, FK
        VARCHAR fonte
        DATE data_validacao
    }

    LocalArmazenamento {
        INT local_ID PK
        VARCHAR nome
        VARCHAR tipo_local
        DECIMAL capacidade_maxima
        DECIMAL temperatura_min
        DECIMAL temperatura_max
        TEXT descricao
        INT local_pai_ID FK
    }

    Armazenamento {
        INT armazenamento_ID PK
        INT produto_ID FK
        INT local_ID FK
        DECIMAL quantidade
        VARCHAR unidade
        DATETIME data_registo
        DATE data_validade
    }

    FichaSeguranca {
        INT ficha_ID PK
        INT produto_ID FK
        VARCHAR versao
        DATE data_emissao
        DATE data_revisao
        VARCHAR idioma
        VARCHAR fornecedor
        VARCHAR documento
    }

    Incompatibilidade {
        INT incompatibilidade_ID PK
        INT produto_A_ID FK
        INT produto_B_ID FK
        TEXT motivo
        VARCHAR fonte
        DATE data_validacao
    }
```


## Interpretação das cardinalidades

- `||--||` : relação 1:1 — exatamente um para exatamente um.
- `||--o{` : relação 1:N — exatamente um para zero ou muitos.
- `|o--o{` : relação 0..1 para zero ou muitos.


## Observações

- A relação Conta–Perfil é 1:1.
- ProdutoQuimico–Perigo é N:M, implementada através de ProdutoPerigo.
- ProdutoQuimico–FichaSeguranca é 1:N.
- ProdutoQuimico–Armazenamento e LocalArmazenamento–Armazenamento são 1:N.
- A entidade LocalArmazenamento apresenta uma relação hierárquica consigo própria.
- Incompatibilidade associa dois produtos químicos distintos.

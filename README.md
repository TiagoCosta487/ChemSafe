# ChemSafe

**Sistema de consulta e gestão de substâncias químicas, informação de segurança e armazenamento.**

O ChemSafe é uma aplicação web desenvolvida no âmbito da unidade curricular de Introdução à Engenharia de Software Industrial (IESI), no tema n.º 31 — Química: armazenagem de produtos perigosos.

O objetivo é reunir num único sistema informação sobre substâncias químicas, propriedades físico-químicas, perigos, Fichas de Dados de Segurança, incompatibilidades e locais de armazenamento.

---

## 1. Funcionalidades

### Catálogo químico
- Consulta e pesquisa de substâncias químicas;
- Identificação por nome, CAS e identificador PubChem;
- Consulta de fórmulas moleculares e propriedades físico-químicas;
- Página de detalhe para cada produto.

### Informação de segurança
- Consulta de perigos e classificações GHS/CLP registadas;
- Associação de Fichas de Dados de Segurança;
- Consulta de documentos PDF disponíveis;
- Registo do âmbito de aplicação das FDS;
- Consulta de incompatibilidades documentadas;
- Estados de validação da informação.

### Armazenamento
- Consulta de locais de armazenamento;
- Organização hierárquica dos locais;
- Consulta dos produtos e quantidades registadas;
- Gestão administrativa dos locais;
- Gestão administrativa dos registos de armazenamento;
- Referências documentais associadas aos locais.

### Listas pessoais
- Criação de listas;
- Personalização do nome, descrição e cor;
- Adição e remoção de produtos;
- Gestão individual das listas por conta.

### Fontes externas
- Pesquisa e análise de candidatos PubChem;
- Aprovação ou rejeição administrativa de candidatos;
- Pesquisa de informação NIST;
- Operações de pesquisa ECHA;
- Importação de informação CAMEO no contexto das incompatibilidades.

### Contas e permissões
- Registo e autenticação;
- Perfil de utilizador;
- Preferências de idioma;
- Separação entre utilizadores comuns e administradores;
- Proteção das operações administrativas no backend.

---

## 2. Tecnologias utilizadas

| Componente | Tecnologia |
|---|---|
| Frontend | React |
| Ferramenta frontend | Vite |
| Linguagem | JavaScript |
| Backend | Node.js |
| API | Express |
| Base de dados | MySQL |
| Ligação MySQL | mysql2 |
| Autenticação | JSON Web Token |
| Proteção de palavras-passe | bcryptjs |
| Comunicação HTTP | Axios |
| Administração da base de dados | MySQL Workbench |
| Controlo de versões | Git e GitHub |

---

## 3. Estrutura do projeto

```text
ChemSafe/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── middleware/
│   │   └── routes/
│   ├── dados/
│   │   ├── cameo/
│   │   └── fds/
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── database/
│   ├── backup/
│   └── scripts/
│
├── docs/
│   ├── diagrams/
│   ├── 01_Descrição_Problema.md
│   ├── 02_Requisitos.md
│   ├── 03_Entidades.md
│   ├── 04_Entradas_Saidas.md
│   ├── 05_Casos_Uso.md
│   ├── 06_Classes.md
│   ├── 07_Base_Dados.md
│   ├── 08_Testes.md
│   ├── 09_Processo_Desenvolvimento.md
│   └── 10_Iniciar_ChemSafe.md
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── ...
│   └── package.json
│
├── IniciarChemSafe.bat
├── README.md
└── .gitignore
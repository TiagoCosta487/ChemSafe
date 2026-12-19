
# ChemSafe

**Sistema de consulta e gestão de substâncias químicas, informação de segurança e armazenamento.**

O **ChemSafe** é uma aplicação web desenvolvida no âmbito da unidade curricular de Introdução à Engenharia de Software Industrial (IESI), no contexto do tema n.º 31 — *Química: armazenagem de produtos perigosos*.

O projeto tem como objetivo centralizar a consulta e a gestão de informação relativa a substâncias químicas, incluindo propriedades físico-químicas, perigos, Fichas de Dados de Segurança (FDS), incompatibilidades químicas e locais de armazenamento.

A aplicação procura facilitar a organização da informação e apoiar a consulta de dados relevantes para a segurança no armazenamento de produtos químicos, mantendo a identificação das respetivas fontes e o estado de validação da informação.

---

## 1. Funcionalidades principais

### Catálogo de substâncias químicas
- Consulta e pesquisa de substâncias químicas;
- Identificação através de nome, número CAS e identificador PubChem;
- Consulta de fórmulas químicas e propriedades físico-químicas;
- Visualização da informação detalhada de cada substância.

### Informação de segurança
- Consulta de perigos e classificações GHS/CLP;
- Associação e consulta de Fichas de Dados de Segurança;
- Acesso aos documentos PDF disponíveis;
- Registo do âmbito de aplicação das FDS, distinguindo substâncias puras, soluções e misturas;
- Consulta de incompatibilidades químicas documentadas;
- Registo da origem e do estado de validação da informação;
- Gestão administrativa de FDS e de incompatibilidades disponível, nesta versão, através da API do backend.

### Gestão de armazenamento
- Consulta dos locais de armazenamento e da respetiva hierarquia;
- Consulta dos produtos e quantidades registados em cada local;
- Gestão administrativa dos locais de armazenamento;
- Gestão administrativa dos registos de armazenamento;
- Associação de referências documentais aos locais.

### Listas pessoais
- Criação e gestão de listas de substâncias;
- Personalização do nome, descrição e cor;
- Adição e remoção de substâncias;
- Separação das listas por conta de utilizador.

### Integração de fontes externas
- Pesquisa de substâncias no PubChem e análise administrativa (aprovação ou rejeição) de candidatos, disponíveis nesta versão através da API do backend, sem ecrã dedicado na interface;
- Pesquisa de informação de identificação no NIST (apenas informativa, sem importação);
- Ligação à pesquisa do portal oficial da ECHA (sem importação automática);
- Consulta do ficheiro de compatibilidade do CAMEO Chemicals (importação automática desativada).

**Nota:** As integrações externas apresentam diferentes níveis de implementação. Nem todas as fontes disponibilizam sincronização completa ou importação de todos os dados. A informação importada deve ser interpretada de acordo com a respetiva origem e estado de validação.

### Contas e permissões
- Registo de contas e autenticação;
- Consulta e atualização do perfil;
- Preferências de idioma;
- Distinção entre utilizadores comuns e administradores;
- Proteção das operações administrativas através de verificações de autorização no backend.

---

## 2. Tecnologias utilizadas

| Componente | Tecnologia |
|---|---|
| Frontend | React |
| Ferramenta de desenvolvimento frontend | Vite |
| Linguagem de programação | JavaScript |
| Backend | Node.js |
| Framework backend | Express |
| Sistema de gestão de bases de dados | MySQL |
| Ligação à base de dados | mysql2 |
| Autenticação | JSON Web Token (JWT) |
| Proteção de palavras-passe | bcryptjs |
| Comunicação HTTP | Fetch API (JavaScript nativo) |
| Administração da base de dados | MySQL Workbench |
| Controlo de versões | Git e GitHub |

---

## 3. Arquitetura e estrutura do projeto

O ChemSafe adota uma arquitetura separada em três componentes principais:

- **Frontend:** responsável pela interface gráfica e interação com os utilizadores;
- **Backend:** responsável pela lógica de negócio, autenticação, autorização, validação e comunicação com os serviços externos;
- **Base de dados:** responsável pela persistência e integridade dos dados.

### Estrutura de diretórios

```text
ChemSafe/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── middleware/
│   │   └── routes/
│   │
│   ├── dados/
│   │   ├── cameo/
│   │   ├── echa/
│   │   └── fds/
│   │
│   ├── package.json
│   └── server.js
│
├── database/
│   └── scripts/
│
├── docs/
│   └── diagrams/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── ...
│   │
│   └── package.json
│
├── Iniciar_ChemSafe.bat
├── Instalacao_Requisitos.md
├── README.md
└── .gitignore
```

*Nota: A estrutura apresentada é simplificada e destaca as principais diretorias e ficheiros do projeto.*

---

## 4. Instalação e execução

### Requisitos prévios
- Windows 10 ou superior;
- Node.js e npm;
- MySQL Server 8.0 ou superior;
- Navegador web atualizado.

### Procedimento

1. Obter o código-fonte através do repositório GitHub ou descarregar o projeto em formato ZIP.
2. Configurar a base de dados MySQL com o nome `chemsafe`.
3. Executar os scripts de `database/scripts/`, começando por `01_Schema.sql` (a ordem e os scripts opcionais estão descritos na secção 5 de [`Instalacao_Requisitos.md`](Instalacao_Requisitos.md)).
4. Executar o ficheiro `Iniciar_ChemSafe.bat`, localizado na diretoria principal do projeto.
5. Na primeira execução, caso `backend/.env` não exista, o launcher cria-o a partir de `backend/.env.example` e termina para permitir a configuração.
6. Configurar `backend/.env` com as credenciais do MySQL e uma chave JWT secreta.
7. Executar novamente `Iniciar_ChemSafe.bat` para iniciar a aplicação.
8. 8. Registar uma conta na aplicação e, para criar o primeiro administrador, seguir a secção 5.4 de [`Instalacao_Requisitos.md`](Instalacao_Requisitos.md).

Após a inicialização, os serviços ficam disponíveis nos seguintes endereços:

| Serviço | Endereço |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:3000 |

As instruções completas de instalação, configuração e resolução de problemas encontram-se no documento [`Instalacao_Requisitos.md`](Instalacao_Requisitos.md).

---

## 5. Base de dados

A base de dados MySQL tem 18 tabelas (11 principais e 7 complementares) e organiza a informação, contemplando:

- Contas e perfis de utilizador;
- Catálogo de substâncias químicas;
- Listas pessoais e respetivas associações;
- Perigos e classificações GHS;
- Fichas de Dados de Segurança;
- Incompatibilidades químicas;
- Locais e registos de armazenamento;
- Informação complementar proveniente de fontes externas, nomeadamente PubChem, NIST e ECHA;
- Referências documentais para armazenamento.

A estrutura procura assegurar a integridade dos dados através de chaves primárias, chaves estrangeiras, restrições de domínio e validações implementadas no backend.

A documentação técnica da base de dados e dos seus componentes encontra-se na diretoria `docs`.

---

## 6. Documentação

A documentação complementar do projeto encontra-se na diretoria `docs`:

- [Descrição do problema e dos objetivos](docs/01_Descricao_Problema.md);
- [Requisitos funcionais e não funcionais](docs/02_Requisitos.md);
- [Entidades e modelo de dados](docs/03_Entidades.md);
- [Entradas e saídas do sistema](docs/04_Entradas_Saidas.md);
- [Casos de utilização](docs/05_Casos_Uso.md);
- [Classes](docs/06_Classes.md);
- [Base de dados](docs/07_Base_Dados.md);
- [Testes e resultados](docs/08_Testes.md);
- [Processo de desenvolvimento](docs/09_Processo_Desenvolvimento.md);
- [Descrição dos diagramas](docs/diagrams/descricao_diagramas.md).

---

## 7. Limitações e âmbito de utilização

O ChemSafe é um projeto académico e uma ferramenta de apoio à consulta e organização de informação química. Não substitui a avaliação de risco, a consulta das FDS oficiais nem os procedimentos de segurança definidos para cada instalação.

A existência de um registo de compatibilidade não garante, por si só, a segurança de qualquer condição de armazenamento. Do mesmo modo, a ausência de uma incompatibilidade registada não deve ser interpretada como confirmação de compatibilidade.

A deteção automática de incompatibilidades entre produtos registados no mesmo local (alertas) está prevista, mas não está implementada nesta versão. As incompatibilidades documentadas podem ser consultadas por produto.

A informação proveniente de fontes externas pode necessitar de validação adicional, nomeadamente quando a classificação depende da concentração, pureza, composição ou condições de utilização.

---

## 8. Repositório

O código-fonte do projeto encontra-se disponível em:

[GitHub — ChemSafe](https://github.com/TiagoCosta487/ChemSafe)

---

**Projeto académico desenvolvido no âmbito da unidade curricular de Introdução à Engenharia de Software Industrial.**

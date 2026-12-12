# Processo de Desenvolvimento

## 1. Introdução

O ChemSafe foi desenvolvido com o objetivo de criar uma aplicação web para organizar e consultar informação sobre substâncias químicas, incluindo propriedades físico-químicas, perigos, Fichas de Dados de Segurança, incompatibilidades e armazenamento.

O desenvolvimento decorreu de forma progressiva, com várias fases de análise, implementação, teste e correção.

## 2. Metodologia de desenvolvimento

Foi seguida uma abordagem incremental e iterativa.

Em vez de desenvolver todas as funcionalidades de uma só vez, o projeto foi dividido em etapas. Cada etapa permitiu implementar uma parte da aplicação, testar o seu comportamento e corrigir problemas antes de avançar.

As principais etapas foram:

1. **Análise do problema e requisitos:** identificação das necessidades dos utilizadores e definição das funcionalidades.
2. **Modelação dos dados:** identificação das entidades, atributos, relações e regras de integridade.
3. **Implementação da base de dados:** criação das tabelas, chaves, restrições, procedimentos, funções e triggers.
4. **Desenvolvimento do backend:** implementação das rotas, operações de acesso aos dados, autenticação e autorização.
5. **Desenvolvimento do frontend:** criação da interface, páginas, navegação e comunicação com a API.
6. **Integração:** ligação entre a interface, o servidor e a base de dados.
7. **Testes e correções:** verificação das funcionalidades, identificação de erros e melhoria da aplicação.
8. **Documentação:** atualização dos documentos técnicos e das instruções de utilização.

Esta abordagem permitiu adaptar o projeto à medida que surgiam novas necessidades.

## 3. Tecnologias e ferramentas

| Tecnologia ou ferramenta | Utilização |
|---|---|
| React | Desenvolvimento da interface. |
| JavaScript | Lógica do frontend e backend. |
| Node.js | Ambiente de execução do servidor. |
| Express | Implementação da API e das rotas. |
| MySQL | Armazenamento dos dados. |
| MySQL Workbench | Administração e consulta da base de dados. |
| mysql2 | Comunicação entre backend e MySQL. |
| JSON Web Token | Autenticação e identificação da sessão. |
| bcryptjs | Proteção das palavras-passe através de hash. |
| Axios | Pedidos HTTP a serviços externos. |
| Vite | Ferramenta de desenvolvimento e compilação do frontend. |
| Visual Studio Code | Ambiente de desenvolvimento. |
| PowerShell | Execução de comandos e testes. |
| Git | Controlo de versões. |
| GitHub | Alojamento do repositório. |

## 4. Arquitetura da aplicação

O ChemSafe está dividido em três componentes principais: frontend, backend e base de dados.

### 4.1. Frontend

O frontend foi desenvolvido em React e é responsável pela interface apresentada ao utilizador.

A estrutura principal inclui:
- Autenticação;
- Catálogo;
- Detalhe dos produtos;
- Incompatibilidades;
- Armazenamento;
- Listas pessoais;
- Perfil;
- Componentes de navegação;
- Traduções e preferências de idioma.

A comunicação com o backend é centralizada nos serviços de API.

### 4.2. Backend

O backend utiliza Node.js e Express.

É responsável por:
- Receber os pedidos do frontend;
- Validar os dados;
- Aplicar as regras de negócio;
- Controlar a autenticação e as permissões;
- Consultar e atualizar a base de dados;
- Comunicar com fontes externas.

As rotas estão organizadas por áreas funcionais, como autenticação, produtos, armazenamento, locais, listas, FDS, incompatibilidades e integrações externas.

### 4.3. Base de dados

A base de dados utiliza MySQL.

Guarda a informação das contas, produtos, perigos, documentos de segurança, incompatibilidades, listas e armazenamento.

A comunicação é feita exclusivamente através do backend, que utiliza as credenciais configuradas no ficheiro de ambiente.

## 5. Organização do repositório

O repositório encontra-se organizado em diferentes pastas:

- `backend/` – servidor, rotas, middleware, configuração e dados de apoio;
- `frontend/` – interface React, páginas, componentes, serviços e estilos;
- `database/` – scripts SQL e estrutura de apoio à base de dados;
- `docs/` – documentação de análise, requisitos, modelação, testes e utilização;
- `README.md` – apresentação geral do projeto;
- `IniciarChemSafe.bat` – inicializador para ambiente Windows.

Esta separação permite manter cada componente organizado e facilita a manutenção do projeto.

## 6. Autenticação e permissões

A autenticação utiliza JSON Web Tokens.

Depois de iniciar sessão, o backend valida o token e identifica a conta autenticada. O papel da conta é utilizado para determinar se a operação pode ser executada.

Existem dois papéis:
- Utilizador comum;
- Administrador.

As operações administrativas são protegidas no backend através de middleware próprio. A interface também adapta os elementos apresentados ao papel do utilizador, mas a autorização efetiva é sempre verificada no servidor.

## 7. Integração de fontes externas

Ao longo do desenvolvimento foram consideradas várias fontes de informação química e regulamentar.

- **PubChem:** pesquisa de substâncias e criação de candidatos sujeitos a aprovação administrativa.
- **NIST:** pesquisa de informação de referência e estruturas para guardar dados associados.
- **ECHA:** pesquisa e estruturas para informação regulamentar.
- **CAMEO:** informação de reatividade e compatibilidade utilizada no contexto das incompatibilidades.

A integração de cada fonte tem um grau de implementação próprio. A existência de uma rota ou tabela não significa que todos os dados dessa fonte estejam automaticamente sincronizados com o catálogo.

## 8. Dificuldades e melhorias

Durante o desenvolvimento foram surgindo dificuldades relacionadas com:
- Autenticação e utilização dos tokens;
- Separação entre permissões de utilizador e administrador;
- Relações e restrições da base de dados;
- Importação e correspondência de dados externos;
- Associação de FDS ao âmbito correto de aplicação;
- Normalização dos pares de produtos nas incompatibilidades;
- Organização dos locais e registos de armazenamento;
- Comunicação entre a interface e o backend.

As correções foram sendo introduzidas ao longo do desenvolvimento, acompanhadas por verificações das funcionalidades afetadas.

## 9. Controlo de versões

O projeto utiliza Git para acompanhar as alterações ao código.

O GitHub aloja o repositório remoto, permitindo manter o histórico de versões e consultar a evolução do trabalho.

Os ficheiros com credenciais, configurações privadas e dados sensíveis não devem ser incluídos no repositório.

## 10. Considerações finais

O desenvolvimento do ChemSafe foi um processo gradual, que permitiu passar de uma definição inicial de requisitos para uma aplicação web com funcionalidades de consulta e gestão.

A separação entre frontend, backend e base de dados facilita a manutenção e permite continuar a melhorar o sistema.

A documentação e os scripts SQL devem acompanhar a implementação real, para evitar diferenças entre o que está descrito e o que a aplicação executa.
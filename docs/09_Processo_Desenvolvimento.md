# 09 — Processo de Desenvolvimento

## 1. Introdução

O desenvolvimento do ChemSafe teve como objetivo criar uma aplicação para apoiar a gestão de produtos químicos, permitindo consultar informação físico-química e regulamentar, acompanhar o inventário e identificar incompatibilidades relevantes para o armazenamento seguro.

O projeto foi desenvolvido de forma progressiva, começando pela definição dos requisitos e modelação da informação, seguindo-se a implementação da base de dados, do backend e do frontend. Ao longo do processo, foram realizadas alterações e melhorias com base nos testes e nos problemas identificados.

## 2. Metodologia de desenvolvimento

Foi adotada uma abordagem incremental e iterativa. Em vez de implementar todas as funcionalidades de uma só vez, o desenvolvimento foi dividido em etapas, permitindo testar e melhorar cada componente antes de avançar.

As principais etapas foram:

1. **Levantamento de requisitos:** identificação dos problemas a resolver, dos utilizadores previstos e das funcionalidades necessárias.
2. **Modelação do sistema:** definição das entidades, relações, regras de negócio e estrutura da base de dados.
3. **Implementação da base de dados:** criação das tabelas, chaves, restrições e triggers em MySQL.
4. **Desenvolvimento do backend:** implementação das rotas, operações, autenticação e controlo de permissões.
5. **Desenvolvimento do frontend:** criação da interface e dos mecanismos de interação com o utilizador.
6. **Integração e testes:** ligação dos diferentes componentes, verificação das funcionalidades e correção de erros.

Esta metodologia permitiu acompanhar a evolução do projeto e adaptar a implementação sempre que foram identificadas necessidades ou limitações.

## 3. Tecnologias e ferramentas utilizadas

Para o desenvolvimento do ChemSafe foram utilizadas várias tecnologias, cada uma com uma função específica:

| Tecnologia ou ferramenta | Aplicação no projeto |
|---|---|
| React | Desenvolvimento da interface gráfica. |
| JavaScript | Implementação da lógica do frontend e do backend. |
| Node.js | Ambiente de execução do backend. |
| Express | Criação e organização das rotas da API. |
| MySQL | Gestão e armazenamento dos dados. |
| MySQL Workbench | Administração e consulta da base de dados. |
| Visual Studio Code | Ambiente principal de desenvolvimento. |
| PowerShell | Execução do servidor e testes de pedidos HTTP. |
| Git | Controlo de versões do projeto. |
| GitHub | Alojamento do repositório e gestão do código-fonte. |

A utilização destas ferramentas permitiu organizar o desenvolvimento e separar as diferentes responsabilidades da aplicação.

## 4. Arquitetura da aplicação

O ChemSafe segue uma arquitetura dividida em três componentes principais: frontend, backend e base de dados.

### 4.1. Frontend

O frontend foi desenvolvido em React e corresponde à interface através da qual os utilizadores interagem com o sistema.

É responsável pela apresentação da informação, navegação entre funcionalidades e envio de pedidos ao backend. Inclui as áreas de autenticação, consulta do catálogo, listas pessoais, armazenamento e gestão administrativa.

### 4.2. Backend

O backend foi desenvolvido em Node.js com Express e funciona como camada intermédia entre a interface e a base de dados.

É responsável por processar os pedidos recebidos, executar as regras de negócio, validar os dados e controlar o acesso às operações. Também gere a comunicação com serviços e fontes externas utilizados pelo projeto.

### 4.3. Base de dados

A base de dados MySQL armazena a informação necessária ao funcionamento da aplicação, incluindo contas, perfis, produtos químicos, perigos, fichas de segurança, locais, inventário e dados complementares provenientes de fontes externas.

A comunicação com a base de dados é realizada pelo backend, evitando o acesso direto a partir do frontend.

## 5. Organização e controlo de versões

O código-fonte foi organizado num repositório Git, alojado no GitHub. Esta organização permite manter os diferentes componentes do projeto separados e acompanhar as alterações realizadas ao longo do desenvolvimento.

A estrutura principal do repositório inclui:

- `backend/` — código do servidor, rotas, middleware e lógica de negócio.
- `frontend/` — interface gráfica e respetivos componentes.
- `database/` — scripts SQL, estrutura da base de dados e dados de apoio.
- `docs/` — documentação técnica e de análise do projeto.
- `README.md` — apresentação geral e instruções de referência do projeto.

O Git foi utilizado para registar alterações através de commits, enquanto o GitHub permite manter uma cópia remota do projeto e facilitar a sua consulta e partilha.

Foram também adotadas medidas para evitar a inclusão de informação privada no repositório, nomeadamente credenciais e ficheiros de configuração com dados sensíveis.

## 6. Dificuldades e melhorias realizadas

Ao longo do desenvolvimento foram surgindo dificuldades técnicas que exigiram alterações à implementação inicial.

Uma das principais áreas de trabalho foi a autenticação e o controlo de permissões. Foi necessário garantir que as operações administrativas fossem protegidas e que os utilizadores comuns apenas tivessem acesso às funcionalidades correspondentes ao seu papel.

A estrutura da base de dados também foi sendo ajustada para acompanhar a evolução dos requisitos, incluindo novas tabelas e atributos destinados à integração de informação proveniente do PubChem, NIST e ECHA.

Outra área importante foi a organização das incompatibilidades e dos locais de armazenamento, onde foram acrescentadas validações para evitar associações incorretas e estruturas hierárquicas inválidas.

Estas alterações resultaram de um processo contínuo de desenvolvimento, teste e correção, contribuindo para uma aplicação mais consistente e funcional.

## 7. Considerações finais

O desenvolvimento do ChemSafe foi um processo gradual, que envolveu a análise dos requisitos, a modelação da informação, a implementação dos diferentes componentes e a sua integração.

A utilização de tecnologias distintas para a interface, lógica de negócio e armazenamento permitiu estruturar a aplicação de forma modular. A adoção de uma metodologia incremental facilitou a identificação de problemas e a introdução de melhorias ao longo do projeto.

O resultado é uma aplicação organizada em diferentes componentes, preparada para apoiar a consulta e gestão de informação sobre produtos químicos e para permitir a evolução futura das suas funcionalidades.

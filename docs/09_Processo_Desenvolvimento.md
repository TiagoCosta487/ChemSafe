
# 9. Processo de Desenvolvimento

## 9.1. Introdução

O desenvolvimento do ChemSafe foi realizado de forma incremental, dividindo o projeto em diferentes componentes e áreas funcionais.

Esta abordagem permitiu desenvolver e verificar separadamente a base de dados, o backend e o frontend, antes da integração dos diferentes módulos.

O processo teve como principais objetivos:

- Desenvolver uma aplicação funcional para consulta e organização de informação química.
- Implementar um modelo de dados coerente com os requisitos identificados.
- Garantir a separação entre interface, lógica de negócio e persistência.
- Implementar mecanismos de autenticação e controlo de permissões.
- Integrar fontes externas de informação química e regulamentar.
- Documentar e testar as funcionalidades desenvolvidas.

## 9.2. Metodologia de desenvolvimento

Foi adotada uma abordagem incremental, organizada em várias etapas.

### 9.2.1. Levantamento de requisitos

A primeira etapa consistiu na identificação das necessidades do sistema e das funcionalidades pretendidas.

Foram identificados dois perfis de utilização:

- Utilizador comum.
- Administrador.

Foram definidos requisitos funcionais, não funcionais e de integridade, permitindo estabelecer as funcionalidades e restrições que deveriam orientar o desenvolvimento.

Foram também identificadas as principais entidades do sistema, os casos de uso e os fluxos de entradas e saídas.

### 9.2.2. Modelação do sistema

Após o levantamento dos requisitos, procedeu-se à modelação conceptual e lógica do ChemSafe.

Esta etapa incluiu:

- Identificação das entidades principais e auxiliares.
- Definição dos atributos de cada entidade.
- Identificação das relações e respetivas cardinalidades.
- Definição das classes e responsabilidades.
- Elaboração dos diagramas Entidade-Relacionamento e de classes.
- Identificação das regras de integridade e negócio.

A modelação permitiu estabelecer a estrutura que seria posteriormente implementada na base de dados.

### 9.2.3. Desenvolvimento da base de dados

A base de dados foi desenvolvida em MySQL, tendo sido criada a estrutura principal através de scripts SQL.

Foram implementadas as tabelas, chaves primárias, chaves estrangeiras, restrições de unicidade e verificações de integridade.

Posteriormente, foram acrescentadas estruturas auxiliares destinadas à integração de fontes externas.

A base de dados foi também complementada com procedimentos e funções armazenadas.

### 9.2.4. Desenvolvimento do backend

O backend foi desenvolvido utilizando Node.js e Express.

Foi criada uma API REST responsável por:

- Receber os pedidos provenientes do frontend.
- Validar os dados introduzidos.
- Aplicar as regras de negócio.
- Controlar a autenticação e as permissões.
- Comunicar com a base de dados MySQL.
- Consultar fontes externas.
- Devolver os resultados ao frontend.

O backend foi organizado por áreas funcionais, permitindo separar as diferentes operações.

### 9.2.5. Desenvolvimento do frontend

O frontend foi desenvolvido utilizando React e Vite.

Foram criadas as principais páginas e componentes da aplicação, incluindo:

- Autenticação e gestão de sessão.
- Catálogo de substâncias químicas.
- Detalhes dos produtos.
- Listas pessoais.
- Armazenamento.
- Consulta de incompatibilidades.
- Perfil e preferências.

A interface foi organizada através de uma navegação lateral, permitindo aceder às diferentes áreas funcionais.

### 9.2.6. Integração dos componentes

Depois do desenvolvimento individual dos principais componentes, procedeu-se à integração do frontend, backend e base de dados.

Foram configurados os pedidos HTTP, a utilização dos tokens JWT e a comunicação com os serviços externos.

Esta etapa permitiu verificar o funcionamento conjunto da aplicação e corrigir problemas de comunicação e integração.

### 9.2.7. Testes e validação

A etapa de testes teve como objetivo verificar as funcionalidades implementadas e garantir o cumprimento das regras definidas.

Foram realizados testes de autenticação, permissões, listas pessoais, armazenamento, validação de dados e integração com fontes externas.

As funcionalidades não implementadas foram identificadas e documentadas como limitações da versão atual.

## 9.3. Tecnologias e ferramentas utilizadas

O desenvolvimento do ChemSafe recorreu a várias tecnologias e ferramentas.

### 9.3.1. Linguagens de programação

| Tecnologia | Utilização |
|---|---|
| JavaScript | Desenvolvimento do frontend e backend. |
| SQL | Criação, consulta e gestão da base de dados. |
| HTML | Estruturação dos elementos da interface. |
| CSS | Apresentação visual e organização da interface. |

### 9.3.2. Frameworks e bibliotecas

| Tecnologia | Utilização |
|---|---|
| React 19 | Construção da interface através de componentes reutilizáveis. |
| Vite 8 | Desenvolvimento e compilação do frontend. |
| Node.js | Ambiente de execução do backend. |
| Express 5 | Criação da API REST e gestão das rotas. |
| mysql2 | Comunicação com a base de dados MySQL. |
| bcryptjs | Proteção das palavras-passe através de hashing. |
| JSON Web Token (JWT) | Autenticação e gestão de sessões. |
| express-rate-limit | Limitação de tentativas de autenticação e registo. |

### 9.3.3. Sistemas de gestão de bases de dados

Foi utilizado o MySQL 8 como sistema de gestão de bases de dados relacional.

A administração e consulta da base de dados foram realizadas através do MySQL Workbench.

### 9.3.4. Ferramentas de desenvolvimento

| Ferramenta | Utilização |
|---|---|
| Visual Studio Code | Escrita, edição e organização do código-fonte. |
| PowerShell | Execução de comandos, instalação de dependências e inicialização da aplicação. |
| MySQL Workbench | Administração e consulta da base de dados. |
| Git | Controlo de versões do projeto. |
| GitHub | Alojamento do repositório e gestão das alterações. |
| diagrams.net (draw.io) | Elaboração dos diagramas e representações visuais. |

### 9.3.5. Fontes externas

Foram consideradas diferentes fontes externas para complementar a informação química e documental.

| Fonte | Utilização |
|---|---|
| PubChem | Pesquisa e importação de substâncias químicas. |
| NIST Chemistry WebBook | Consulta de informação química. |
| ECHA | Consulta de informação regulamentar. |
| CAMEO Chemicals | Consulta de informação sobre reatividade e incompatibilidade. |
| Labbox / Labkem | Obtenção de Fichas de Dados de Segurança. |

A integração destas fontes apresenta diferentes níveis de implementação. Apenas o PubChem permite importar dados para o catálogo através do processo de aprovação administrativa.

### 9.3.6. Inteligência artificial

Durante o desenvolvimento foram utilizadas ferramentas de inteligência artificial, nomeadamente ChatGPT e Claude, como apoio à programação, análise de erros, compreensão de conceitos, organização da documentação e revisão de soluções técnicas.

Estas ferramentas foram também utilizadas como apoio à obtenção de alguns dados generalizados de compostos químicos.

A informação obtida necessitou de análise e validação, não substituindo a consulta das fontes documentais oficiais.

Importa distinguir a utilização de inteligência artificial como ferramenta de apoio ao desenvolvimento da integração de inteligência artificial na própria aplicação: o ChemSafe não depende de modelos de inteligência artificial para executar as suas funcionalidades principais.

## 9.4. Organização do projeto

O projeto encontra-se dividido em duas componentes principais: frontend e backend, complementadas pelos scripts SQL e documentação.

A organização geral é a seguinte:

```text
ChemSafe/
│
├── frontend/
│   ├── assets/
│   ├── components/
│   ├── i18n/
│   ├── pages/
│   ├── services/
│   ├── utils/
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── middleware/
│   │   └── routes/
│   │
│   ├── dados/
│   │   └── fds/
│   │
│   ├── package.json
│   └── .env.example
│
├── database/
│   └── scripts SQL
│
├── docs/
│   ├── 01_Introducao.md
│   ├── 02_Requisitos.md
│   ├── 03_Entidades.md
│   ├── 04_Entradas_Saídas.md
│   ├── 05_Casos_Uso.md
│   ├── 06_Classes.md
│   ├── 07_Base_Dados.md
│   ├── 08_Testes.md
│   └── 09_Processo_Desenvolvimento.md
│
├── Iniciar_ChemSafe.bat
├── README.md
└── REQUISITOS.md
```

Esta estrutura permite manter os diferentes componentes organizados e facilita a manutenção do projeto.

## 9.5. Controlo de versões e gestão do projeto

O controlo de versões foi realizado através do Git, enquanto o GitHub foi utilizado para alojar o repositório remoto do ChemSafe.

Estas ferramentas permitiram acompanhar as alterações efetuadas ao código e à documentação ao longo do desenvolvimento.

O controlo de versões permite:

- Registar alterações efetuadas nos ficheiros.
- Consultar o histórico de desenvolvimento.
- Comparar diferentes versões do projeto.
- Sincronizar o trabalho com o repositório remoto.
- Manter uma cópia centralizada do código-fonte.

Os ficheiros de configuração com credenciais e informação sensível, como o `.env`, não devem ser incluídos no repositório. Para facilitar a configuração inicial, é disponibilizado um ficheiro `.env.example` com as variáveis necessárias.

## 9.6. Evolução da interface

Durante o desenvolvimento, a interface foi sendo ajustada para simplificar a navegação e melhorar a experiência de utilização.

| Alteração | Justificação |
|---|---|
| Reunião dos locais e inventário numa única área de armazenamento | Evitar a separação de funcionalidades diretamente relacionadas. |
| Implementação de uma sidebar recolhível | Simplificar a navegação e libertar espaço de trabalho. |
| Integração das operações administrativas nas mesmas páginas | Distinguir permissões sem criar interfaces independentes. |
| Integração das preferências de idioma e aparência no perfil | Reunir as definições pessoais num único local. |
| Remoção da tradução automática | Reduzir dependências e manter apenas os idiomas definidos para a aplicação. |

Estas alterações permitiram aproximar a implementação final da organização funcional pretendida.

## 9.7. Instalação e execução

O ChemSafe foi desenvolvido para funcionar num ambiente Windows com Node.js e MySQL instalados.

A aplicação disponibiliza um ficheiro de inicialização que auxilia a preparação do ambiente e o arranque dos diferentes componentes.

O processo geral de instalação inclui:

1. Obter o projeto através do repositório GitHub.
2. Confirmar a instalação do Node.js e do MySQL.
3. Instalar as dependências do frontend e backend.
4. Configurar as variáveis de ambiente através do ficheiro `.env`.
5. Criar e preparar a base de dados através dos scripts SQL.
6. Iniciar a aplicação através do ficheiro de inicialização.
7. Aceder à interface através do navegador.

As instruções detalhadas e os requisitos de instalação encontram-se documentados nos ficheiros `README.md` e `REQUISITOS.md`.

## 9.8. Limitações identificadas

Durante o desenvolvimento foram identificadas algumas funcionalidades que não ficaram concluídas na versão atual.

Entre as principais limitações encontram-se:

- Ausência de alertas automáticos de incompatibilidade no armazenamento.
- Ausência de importação automática de informação da CAMEO.
- Integração limitada das fontes NIST e ECHA.
- Ausência de páginas administrativas próprias para gestão de FDS, incompatibilidades e candidatos PubChem.
- Necessidade de aumentar a abrangência do catálogo químico.
- Necessidade de reforçar a cobertura de testes automatizados.

Estas limitações não impedem o funcionamento dos principais módulos implementados, mas representam oportunidades de evolução.

## 9.9. Trabalho futuro

O desenvolvimento futuro do ChemSafe poderá incidir sobre as seguintes áreas:

### Expansão do catálogo

Aumentar o número de substâncias químicas disponíveis e enriquecer os respetivos registos com propriedades e documentação.

### Integrações externas

Desenvolver mecanismos de importação de informação da CAMEO, ECHA e NIST, acompanhados por processos de validação antes da integração na base de dados.

### Alertas de incompatibilidade

Implementar um mecanismo que identifique produtos com incompatibilidades documentadas quando se encontram associados ao mesmo local de armazenamento.

### Interface administrativa

Desenvolver páginas próprias para gerir FDS, incompatibilidades e candidatos PubChem, reduzindo a necessidade de executar estas operações diretamente através da API.

### Testes automatizados

Aumentar a cobertura de testes unitários e de integração, permitindo verificar sistematicamente o comportamento da aplicação.

### Qualidade da informação

Reforçar os mecanismos de verificação das fontes, atualização dos documentos e identificação do respetivo âmbito de aplicação.

## 9.10. Considerações finais

O processo de desenvolvimento do ChemSafe permitiu aplicar conhecimentos de engenharia de software, modelação de bases de dados, programação e integração de sistemas.

A utilização de uma arquitetura dividida em camadas e de uma abordagem incremental facilitou a implementação dos diferentes módulos e a sua integração progressiva.

Apesar das funcionalidades ainda não concluídas, a versão atual constitui uma base funcional para a gestão e consulta de informação química, permitindo futuras melhorias e expansão do sistema.
```

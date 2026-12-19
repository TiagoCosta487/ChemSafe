# Descrição do problema

## 1.1. Contexto

Os laboratórios, instituições de ensino, centros de investigação e instalações industriais utilizam diferentes substâncias químicas, cada uma com propriedades, perigos e necessidades de armazenamento próprias.

A gestão destes produtos exige o acesso a informação variada: identificação da substância, número CAS, fórmula química, propriedades físico-químicas, classificação de perigo, Fichas de Dados de Segurança (FDS), incompatibilidades conhecidas e localização no espaço de armazenamento.

Na prática, esta informação pode estar distribuída por documentos PDF, bases de dados externas, folhas de cálculo e registos internos. Quando não existe um sistema centralizado, torna-se mais difícil manter os dados organizados e consultar rapidamente a informação necessária.

## 1.2. Problema identificado

A dispersão da informação relativa aos produtos químicos pode originar várias dificuldades:

- Dificuldade em consultar os dados de identificação e as propriedades das substâncias;
- Fichas de Dados de Segurança guardadas em diferentes locais e formatos;
- Falta de uma visão centralizada dos produtos existentes e das respetivas localizações;
- Dificuldade em identificar incompatibilidades químicas documentadas;
- Informação incompleta, desatualizada ou proveniente de fontes diferentes;
- Dificuldade em distinguir dados confirmados de informação ainda por validar.

Estas dificuldades afetam a organização do inventário e podem dificultar a identificação de situações que mereçam atenção durante o armazenamento.

## 1.3. Solução proposta

O ChemSafe é uma aplicação web desenvolvida para centralizar a consulta e a gestão de informação relativa a substâncias químicas.

A aplicação utiliza uma base de dados relacional MySQL, um backend desenvolvido em Node.js com Express e uma interface frontend desenvolvida em React.

O sistema permite consultar um catálogo de substâncias químicas, visualizar propriedades físico-químicas, perigos, FDS e incompatibilidades, bem como consultar os locais e registos de armazenamento.

Também disponibiliza funcionalidades para criar listas pessoais de produtos, gerir informação de armazenamento e analisar dados provenientes de fontes externas.

A aplicação inclui mecanismos de validação e controlo de permissões. Por exemplo, os candidatos provenientes do PubChem não são adicionados automaticamente ao catálogo: ficam sujeitos à análise e decisão de um administrador (nesta versão, através da API do backend).

No caso das incompatibilidades, o sistema permite consultar as relações documentadas de cada produto, com a respetiva classificação, fonte e estado de validação. Está prevista a apresentação de alertas informativos quando dois produtos com incompatibilidade registada ficam associados ao mesmo local, sem bloquear a operação. Esta funcionalidade não está implementada nesta versão.

## 1.4. Utilizadores e papéis

O ChemSafe distingue dois papéis principais:

**Utilizador comum**

Pode:
- Criar uma conta e iniciar sessão;
- Consultar e pesquisar o catálogo de produtos químicos;
- Consultar propriedades, perigos, FDS e incompatibilidades;
- Consultar locais de armazenamento e produtos aí registados;
- Criar, editar e eliminar as suas listas pessoais;
- Alterar as preferências disponíveis no perfil.

As listas são associadas à conta que as criou. O utilizador comum não pode gerir os registos gerais de produtos, locais ou armazenamento.

**Administrador**

Dispõe das funcionalidades de consulta do utilizador comum e, adicionalmente, pode:
- Gerir locais de armazenamento;
- Criar, editar, eliminar e importar locais;
- Criar, editar e eliminar registos de armazenamento;
- Gerir Fichas de Dados de Segurança e o respetivo estado de validação (nesta versão, através da API);
- Registar e validar incompatibilidades (nesta versão, através da API);
- Analisar e aprovar ou rejeitar candidatos provenientes do PubChem (nesta versão, através da API);
- Executar operações administrativas sobre a informação disponibilizada pelo sistema.

As operações de administração são protegidas no backend, não dependendo apenas da apresentação ou ocultação de elementos na interface.

## 1.5. Necessidades e objetivos

### Necessidades

- **N01** – Centralizar a informação relativa às substâncias químicas.
- **N02** – Facilitar a pesquisa e consulta das propriedades físico-químicas.
- **N03** – Permitir a consulta de perigos e Fichas de Dados de Segurança.
- **N04** – Consultar os produtos e as respetivas localizações de armazenamento.
- **N05** – Identificar incompatibilidades químicas documentadas.
- **N06** – Distinguir informação validada de informação pendente de verificação.
- **N07** – Separar as funcionalidades de consulta das operações administrativas.
- **N08** – Facilitar a organização pessoal dos produtos através de listas.

### Objetivos

- **O1** – Desenvolver uma base de dados relacional que organize os produtos químicos e a informação associada.
- **O2** – Implementar operações de consulta, criação, atualização e eliminação de registos, de acordo com as permissões.
- **O3** – Disponibilizar informação sobre identificação e propriedades físico-químicas.
- **O4** – Integrar a consulta de perigos, FDS e incompatibilidades.
- **O5** – Permitir a consulta e gestão do inventário e dos locais de armazenamento.
- **O6** – Implementar mecanismos de validação e rastreabilidade das fontes.
- **O7** – Desenvolver uma interface web organizada e adaptada aos diferentes papéis.
- **O8** – Permitir a organização de produtos através de listas pessoais.


## 1.6. Regras e validações

O funcionamento do ChemSafe considera as seguintes regras:

- Cada conta possui um papel que determina as operações que pode realizar.
- As palavras-passe são armazenadas através de hashes, não em texto simples.
- O acesso às rotas protegidas exige autenticação.
- As operações administrativas são verificadas no backend.
- Os produtos são identificados através dos seus dados químicos, podendo incluir número CAS e identificador PubChem.
- Os candidatos provenientes de fontes externas só entram no catálogo após decisão administrativa.
- As listas pessoais pertencem à conta que as criou.
- Cada registo de armazenamento deve estar associado a um produto e a um local existentes.
- As incompatibilidades devem identificar os dois produtos envolvidos, a classificação e a respetiva fonte.
- A informação das FDS deve indicar o âmbito de aplicação, quando conhecido, para evitar confundir substâncias puras com soluções ou misturas.
- Os registos pendentes de validação não devem ser apresentados como informação confirmada.

Está prevista a apresentação de alertas quando existem incompatibilidades registadas entre produtos associados ao mesmo local. Esta funcionalidade ainda não está implementada. Quando existir, os alertas serão informativos, não bloquearão operações e não substituirão a avaliação de segurança.

## 1.7. Âmbito e limitações

### Âmbito

O ChemSafe contempla:
- Gestão e consulta do catálogo de substâncias químicas;
- Consulta de propriedades físico-químicas;
- Consulta de perigos e classificações GHS/CLP registadas;
- Gestão e consulta de FDS;
- Registo e consulta de incompatibilidades;
- Consulta e gestão de locais de armazenamento;
- Registo de quantidades e localizações;
- Gestão de listas pessoais;
- Autenticação e controlo de permissões;
- Consulta e integração parcial de informação de fontes externas.

### Limitações

O ChemSafe não realiza uma avaliação química autónoma nem determina, por si só, se uma combinação de substâncias é segura.

A informação sobre incompatibilidades depende dos registos existentes e das respetivas fontes. A ausência de uma incompatibilidade registada não significa que dois produtos sejam compatíveis.

A informação proveniente de fontes externas pode necessitar de validação, nomeadamente quando depende da concentração, pureza, estado físico, fornecedor ou forma de apresentação.

A integração com PubChem permite pesquisar e analisar candidatos para o catálogo. As funcionalidades NIST e ECHA devem ser entendidas de acordo com as operações efetivamente disponíveis na versão implementada, não como sincronização automática e completa das respetivas bases de dados.

O sistema é uma ferramenta de apoio à organização e consulta de informação. Não substitui as FDS oficiais, a legislação aplicável, os procedimentos internos ou a avaliação de risco por profissionais competentes.

## 1.8. Glossário

| Termo | Significado |
|---|---|
| CAS | Identificador numérico atribuído a substâncias químicas pelo Chemical Abstracts Service. |
| PubChem | Base de dados pública de informação química, mantida pelo National Center for Biotechnology Information. |
| NIST | National Institute of Standards and Technology, entidade que disponibiliza informação científica e dados de referência. |
| ECHA | Agência Europeia dos Produtos Químicos. |
| CAMEO | Sistema de informação química desenvolvido pela NOAA e pela EPA, incluindo informação sobre reatividade e compatibilidade. |
| GHS | Sistema Globalmente Harmonizado de classificação e rotulagem de produtos químicos. |
| CLP | Regulamento europeu relativo à classificação, rotulagem e embalagem de substâncias e misturas. |
| FDS | Ficha de Dados de Segurança. |
| JWT | JSON Web Token, utilizado para autenticação e identificação da sessão. |
| Candidato | Registo proveniente de uma fonte externa que aguarda análise antes de entrar no catálogo. |
| Incompatibilidade | Relação documentada entre duas substâncias que indica uma reação ou condição potencialmente perigosa. |

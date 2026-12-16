
# Descrição dos diagramas ChemSafe

Este documento apresenta uma descrição complementar dos diagramas utilizados na modelação e documentação do ChemSafe. Cada diagrama representa uma perspetiva diferente do sistema, desde as interações dos utilizadores até à organização conceptual e física dos dados.

## 1. Diagrama de casos de uso

O diagrama representa os dois atores principais do ChemSafe: **Utilizador** e **Administrador**. O administrador especializa o utilizador, herdando as suas permissões e funcionalidades comuns, e acrescentando as operações administrativas.

O modelo contempla os 11 casos de uso definidos na documentação:

- **UC01 — Registar conta:** criação de uma conta para aceder ao sistema.
- **UC02 — Iniciar sessão:** autenticação e acesso às funcionalidades permitidas.
- **UC03 — Gerir perfil:** consulta e atualização dos dados e preferências pessoais.
- **UC04 — Consultar catálogo e detalhe de produto:** pesquisa de substâncias e consulta da respetiva informação.
- **UC05 — Consultar informação de segurança:** consulta de perigos, Fichas de Dados de Segurança e incompatibilidades.
- **UC06 — Gerir listas pessoais:** criação e manutenção de listas individuais de substâncias.
- **UC07 — Consultar armazenamento:** consulta dos locais e dos registos de armazenamento.
- **UC08 — Gerir locais e armazenamento:** manutenção administrativa dos locais e dos registos de inventário.
- **UC09 — Gerir fichas de segurança:** registo, edição e validação das FDS.
- **UC10 — Gerir incompatibilidades:** registo, edição e validação das incompatibilidades químicas.
- **UC11 — Importar dados de fontes externas:** análise e integração administrativa de informação proveniente de fontes externas.

A separação entre os atores representa as permissões definidas no sistema. As operações administrativas são protegidas através de verificações de autorização no backend.

## 2. Diagrama entidade–relação

O diagrama entidade–relação representa as 11 entidades principais do modelo de dados do ChemSafe e as respetivas associações.

As entidades representam os elementos fundamentais do domínio, incluindo contas, perfis, substâncias químicas, listas pessoais, perigos, Fichas de Dados de Segurança, incompatibilidades e armazenamento.

Algumas entidades desempenham também funções associativas ou de registo:
- **ListaProduto:** relaciona listas pessoais com substâncias químicas.
- **ProdutoPerigo:** associa substâncias às respetivas classificações de perigo.
- **Armazenamento:** regista a presença de uma substância num determinado local, incluindo quantidade e unidade.
- **Incompatibilidade:** relaciona dois produtos químicos, identificados pelos papéis A e B.

O modelo contempla ainda relações hierárquicas entre locais de armazenamento, permitindo representar locais que contêm outros locais.

A entidade FichaSeguranca pode estar associada à conta responsável pela validação e a uma versão anterior da própria ficha, permitindo conservar a rastreabilidade das revisões.

O diagrama apresenta a estrutura conceptual e as relações principais, não substituindo a descrição integral dos atributos e das restrições do modelo físico.

## 3. Diagrama de classes

O diagrama de classes representa o modelo conceptual do domínio do ChemSafe através de 18 classes.

São representadas as principais estruturas de informação e as respetivas responsabilidades, relações e multiplicidades. A modelação permite compreender a organização lógica da aplicação e a forma como os diferentes elementos do sistema se relacionam.

As operações apresentadas nas classes representam responsabilidades conceptuais. Não significam necessariamente que exista um método JavaScript com o mesmo nome ou que cada classe corresponda diretamente a uma classe implementada no código-fonte.

O diagrama complementa o modelo entidade–relação: enquanto este último evidencia a organização dos dados e as suas relações, o diagrama de classes apresenta uma perspetiva orientada aos conceitos e responsabilidades do sistema.

## 4. Diagrama da base de dados

O diagrama da base de dados representa a estrutura física do ChemSafe em MySQL, contemplando 18 tabelas: 11 principais e 7 complementares.

São apresentados os principais atributos, as chaves primárias (PK), as chaves estrangeiras (FK) e as restrições de unicidade relevantes para a integridade dos dados.

Entre as relações e restrições representadas encontram-se:
- Relação entre contas e perfis, com correspondência de um para um.
- Associação entre listas pessoais e produtos através de ListaProduto.
- Associação entre produtos e perigos através de ProdutoPerigo.
- Relações entre produtos, FDS e incompatibilidades.
- Relações entre produtos, locais e registos de armazenamento.
- Hierarquia de locais através da autorreferência de LocalArmazenamento.
- Relações com as tabelas complementares de informação PubChem, NIST e ECHA.

O modelo físico contempla também restrições destinadas a preservar a coerência dos dados, nomeadamente a prevenção de quantidades negativas no armazenamento, a validação dos intervalos de temperatura dos locais e a ordenação dos pares de produtos nas incompatibilidades.

As regras de negócio que não são asseguradas diretamente por restrições SQL, como a prevenção de ciclos na hierarquia dos locais, são verificadas no backend.

**Nota:** O diagrama deve corresponder à estrutura efetivamente instalada na base de dados. O ficheiro `01_Schema.sql` constitui a definição inicial do esquema e deve ser complementado pelas alterações e estruturas auxiliares aplicadas posteriormente. Em caso de divergência, a referência para a estrutura física é o resultado de `SHOW CREATE TABLE` na base de dados atual.

## 5. Diagrama de entradas e saídas

O diagrama de entradas e saídas representa a informação recebida pelo ChemSafe, a sua origem, o processamento realizado pelo sistema e os resultados disponibilizados aos diferentes intervenientes.

As entradas incluem os dados introduzidos pelos utilizadores e administradores, a informação armazenada na base de dados, os documentos de segurança e os dados obtidos através das fontes externas integradas.

As principais saídas incluem:
- Resultados de pesquisa e informação detalhada das substâncias químicas.
- Propriedades físico-químicas e classificações de perigo.
- Fichas de Dados de Segurança e respetivos documentos PDF.
- Informação sobre incompatibilidades registadas.
- Listas pessoais e respetivos produtos.
- Locais de armazenamento e registos de inventário.
- Resultados das operações administrativas e da importação de dados externos.
- Estados de validação e identificação das fontes de informação.

A consulta de incompatibilidades corresponde à apresentação de relações previamente registadas. Não deve ser confundida com a geração automática de alertas quando duas substâncias se encontram no mesmo local, uma vez que essa funcionalidade não está implementada na versão atual.

O diagrama permite compreender o fluxo geral da informação entre os utilizadores, a aplicação, a base de dados e as fontes externas.

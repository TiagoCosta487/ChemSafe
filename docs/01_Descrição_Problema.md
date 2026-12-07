# Descrição do problema

## 1.1 Contexto

Os laboratórios, instituições de investigação e instalações industriais utilizam diversos produtos químicos, cada um com características, propriedades, perigos e requisitos de armazenamento específicos. A sua gestão exige o acesso a dados de identificação, propriedades físico-químicas, classificações de perigo, Fichas de Dados de Segurança (FDS), incompatibilidades conhecidas e respetivas localizações.

Estes dados encontram-se frequentemente dispersos por diferentes fontes e formatos, como documentos técnicos, ficheiros PDF, folhas de cálculo e registos internos, o que dificulta a sua organização e consulta.

Considere-se, por exemplo, um laboratório de ensino partilhado por vários docentes e alunos, com dezenas ou centenas de reagentes distribuídos por várias salas e armários [ajustar à escala do vosso cenário]. Nesse contexto, saber rapidamente o que existe, onde está e que cuidados exige cada produto é uma necessidade diária.


## 1.2 Problema identificado

A dispersão da informação relativa aos produtos químicos pode originar várias dificuldades na sua gestão, nomeadamente:

- Consulta pouco eficiente dos dados de identificação, propriedades e perigos dos produtos;
- Dificuldade em localizar e consultar as respetivas Fichas de Dados de Segurança;
- Falta de uma visão centralizada das localizações e quantidades dos produtos armazenados;
- Dificuldade em identificar incompatibilidades documentadas entre produtos presentes no mesmo espaço;
- Maior probabilidade de utilização de dados incompletos, desatualizados ou inconsistentes.

Estas limitações afetam a organização e a eficiência do trabalho e podem também representar uma preocupação de segurança. A falta de acesso atempado a dados sobre perigos e incompatibilidades pode dificultar a identificação de situações de armazenamento potencialmente problemáticas.

Torna-se, assim, importante dispor de uma solução que permita reunir, organizar e consultar estes dados de forma centralizada e estruturada.


## 1.3 Solução proposta

O ChemSafe consiste no desenvolvimento de um sistema de informação destinado à gestão de produtos químicos e dos dados associados às suas características, perigos e armazenamento.

A solução assenta numa base de dados relacional que permite organizar e relacionar os produtos, as suas propriedades físico-químicas, classificações de perigo, FDS, locais de armazenamento e incompatibilidades documentadas.

O sistema disponibiliza funcionalidades de registo, atualização, pesquisa e consulta de produtos químicos, permitindo também acompanhar as quantidades e localizações registadas no inventário. Adicionalmente, identifica possíveis situações de incompatibilidade entre produtos através de alertas informativos, sem bloquear automaticamente as operações.

Para facilitar o enriquecimento do catálogo, o sistema pode receber candidatos a produtos provenientes de fontes externas (por exemplo, bases de dados públicas de substâncias químicas). Estes candidatos não entram diretamente no catálogo: ficam pendentes até serem analisados e aprovados por um administrador, o que preserva a fiabilidade dos dados.

A aplicação dispõe de uma interface web desenvolvida em React, concebida para facilitar a utilização do sistema e o acesso à informação disponibilizada.


## 1.4 Utilizadores e papéis

O ChemSafe destina-se a pessoas envolvidas na utilização e gestão de produtos químicos, nomeadamente alunos, professores, investigadores e técnicos de laboratório. O acesso às funcionalidades é organizado em dois papéis, o que separa as operações de consulta das tarefas de administração. O detalhe das funcionalidades de cada papel é especificado na secção de requisitos.

**Utilizador comum.** Cria e gere a sua conta e perfil, pesquisa e consulta o catálogo (propriedades, perigos, FDS e incompatibilidades), consulta locais e registos de armazenamento e mantém listas pessoais de produtos, que são privadas e visíveis apenas para o próprio utilizador [confirmar]. Tem acesso apenas de consulta ao catálogo e ao armazenamento, não podendo alterar os respetivos registos.

**Administrador.** Dispõe de todas as funcionalidades do utilizador comum e, adicionalmente, gere contas de utilizador, produtos químicos, classificações de perigo GHS/CLP e documentação associada, valida as incompatibilidades registadas, gere os locais de armazenamento (incluindo a sua organização hierárquica) e as associações entre produtos e locais, e analisa e decide sobre os candidatos a produtos provenientes de fontes externas.


## 1.5 Necessidades e objetivos

### Necessidades

O desenvolvimento do ChemSafe procura responder às seguintes necessidades:

- **N01** – Centralizar a informação relativa aos produtos químicos;
- **N02** – Facilitar o acesso aos dados de identificação e às propriedades dos produtos;
- **N03** – Permitir a consulta de informação de segurança, como perigos e FDS;
- **N04** – Conhecer as quantidades e localizações registadas dos produtos;
- **N05** – Identificar incompatibilidades documentadas entre produtos;
- **N06** – Melhorar a consistência e a fiabilidade da informação;
- **N07** – Garantir uma utilização simples, com acesso adequado a cada tipo de utilizador.

### Objetivos

Para responder às necessidades identificadas, o projeto estabelece os seguintes objetivos:

- **O1** – Desenvolver uma base de dados relacional adequada à organização da informação e das respetivas relações;
- **O2** – Implementar operações de criação, consulta, atualização e remoção dos principais registos;
- **O3** – Aplicar mecanismos de validação que contribuam para a integridade e consistência dos dados;
- **O4** – Disponibilizar informação sobre a identificação, propriedades, perigos e FDS dos produtos;
- **O5** – Permitir a pesquisa e consulta do inventário, incluindo as quantidades e localizações registadas;
- **O6** – Identificar incompatibilidades documentadas, incluindo situações em que os produtos se encontram associados ao mesmo local de armazenamento;
- **O7** – Desenvolver uma interface web intuitiva, com funcionalidades diferenciadas por papel.

### Tabela de rastreabilidade entre necessidades e objetivos

A tabela seguinte estabelece a correspondência entre as necessidades identificadas e os objetivos definidos. Todos os objetivos respondem a pelo menos uma necessidade.

| N.º | Necessidade | Objetivos associados |
|---|---|---|
| N01 | Centralização da informação | O1 – Base de dados relacional; O2 – Operações de criação, consulta, atualização e remoção |
| N02 | Acesso facilitado aos dados químicos | O4 – Disponibilizar identificação, propriedades, perigos e FDS; O5 – Pesquisa e consulta |
| N03 | Consulta de informação de segurança | O4 – Disponibilizar identificação, propriedades, perigos e FDS |
| N04 | Conhecimento do inventário e armazenamento | O5 – Pesquisa e consulta de quantidades e localizações |
| N05 | Identificação de incompatibilidades | O6 – Identificação de incompatibilidades e alertas |
| N06 | Fiabilidade da informação | O3 – Validação e integridade dos dados |
| N07 | Utilização simples e adequada a cada utilizador | O7 – Interface web intuitiva com funcionalidades por papel |


## 1.6 Regras e validações

O funcionamento do ChemSafe considera um conjunto de regras destinadas a garantir a integridade, consistência e qualidade da informação:

- O número CAS, quando aplicável, deve respeitar o formato `XXXXXXX-YY-Z` (de dois a sete algarismos, seguidos de dois algarismos e de um dígito de controlo, separados por hífenes) e o dígito de controlo deve ser válido de acordo com o algoritmo oficial do CAS;
- Os campos essenciais à identificação dos produtos são de preenchimento obrigatório;
- A informação relativa aos perigos deve permitir identificar a respetiva fonte documental;
- As incompatibilidades registadas devem identificar os produtos envolvidos e a respetiva fonte de informação;
- Cada registo de armazenamento deve estar associado a um produto e a um local existentes;
- Os candidatos a produtos provenientes de fontes externas só são incluídos no catálogo após aprovação de um administrador;
- As operações de gestão devem respeitar as permissões atribuídas à conta autenticada;
- A eliminação de registos deve considerar as relações e dependências existentes, evitando inconsistências na base de dados.

O sistema deve também identificar situações em que produtos com incompatibilidades documentadas se encontram associados ao mesmo local de armazenamento, apresentando alertas ao utilizador. Estes alertas têm caráter informativo e não impedem automaticamente a realização de operações.


## 1.7 Âmbito e limitações

**Âmbito do projeto**

O projeto contempla o desenvolvimento de uma aplicação web suportada por uma base de dados relacional, destinada à gestão e consulta de produtos químicos. Inclui funcionalidades relacionadas com o catálogo de produtos, propriedades físico-químicas, perigos, Fichas de Dados de Segurança, incompatibilidades, contas de utilizador, listas pessoais, armazenamento e receção de candidatos a produtos de fontes externas.

O sistema permite registar e consultar quantidades e localizações dos produtos, mas não pretende abranger funcionalidades avançadas de movimentação de materiais, aprovisionamento, encomendas ou gestão logística.

**Limitações**

A identificação de incompatibilidades depende dos dados documentados e registados no sistema, não sendo realizada qualquer avaliação química autónoma. Assim, a utilidade dos alertas está diretamente ligada à qualidade e à completude desses registos: incompatibilidades que não tenham sido registadas não geram qualquer alerta.

O ChemSafe constitui uma ferramenta de apoio à organização e consulta de informação, não substituindo as Fichas de Dados de Segurança, os procedimentos de segurança aplicáveis ou a avaliação de profissionais responsáveis.


## 1.8 Glossário

- **Produto químico:** substância registada no sistema e identificada através dos respetivos dados de identificação.
- **Número CAS:** identificador numérico único atribuído pelo Chemical Abstracts Service a cada substância química, composto por três blocos separados por hífenes, o último dos quais é um dígito de controlo.
- **GHS/CLP:** sistemas de classificação e rotulagem de perigos químicos. O GHS (Sistema Globalmente Harmonizado) é o padrão internacional e o CLP é o regulamento europeu que o aplica.
- **Perigo:** característica ou classificação de um produto químico que indica a possibilidade de causar danos à saúde, à segurança ou ao ambiente.
- **Ficha de Dados de Segurança (FDS):** documento que reúne informação sobre as propriedades, perigos, medidas de prevenção, manuseamento, armazenamento e procedimentos de emergência relativos a um produto químico.
- **Incompatibilidade:** relação entre dois produtos químicos cuja combinação ou armazenamento conjunto é identificado como potencialmente perigoso com base em informação documentada.
- **Candidato a produto:** registo de um produto proveniente de uma fonte externa, pendente de aprovação por um administrador antes de integrar o catálogo.
- **Local de armazenamento:** espaço físico destinado ao armazenamento de produtos químicos, podendo corresponder a diferentes níveis de organização, como edifícios, salas, armários ou prateleiras.
- **Armazenamento:** associação entre um produto químico, um local físico e a respetiva quantidade registada.
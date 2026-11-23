# Descrição do problema

## 1.1 Contexto

Laboratórios, instituições de investigação e instalações industriais utilizam diversos produtos químicos, cada um com características, propriedades, perigos e requisitos de armazenamento específicos. A gestão destes produtos exige o acesso a diferentes tipos de informação, nomeadamente dados de identificação, propriedades físico-químicas, classificações de perigo, Fichas de Dados de Segurança (FDS), incompatibilidades conhecidas e respetivas localizações de armazenamento.

Esta informação é frequentemente disponibilizada através de diferentes fontes e formatos, como documentos técnicos, ficheiros PDF, folhas de cálculo e registos internos, tornando a sua organização e consulta mais exigentes.

## 1.2 Problema identificado

A dispersão da informação relativa aos produtos químicos por diferentes documentos, folhas de cálculo e registos independentes pode originar diversas dificuldades na sua gestão:

- Consulta pouco eficiente dos dados de identificação, propriedades e perigos associados a cada produto;
- Dificuldade em localizar e consultar as Fichas de Dados de Segurança correspondentes;
- Falta de uma visão centralizada da localização física e da distribuição dos produtos pelos diferentes espaços de armazenamento;
- Dificuldade em identificar incompatibilidades documentadas entre produtos presentes no mesmo espaço de armazenamento;
- Maior probabilidade de utilização de informação desatualizada, incompleta ou inconsistente.

Estas limitações representam não só um problema de organização e eficiência, mas também uma preocupação ao nível da segurança. A falta de acesso atempado a informação relevante sobre os perigos e as incompatibilidades dos produtos pode dificultar a identificação de situações de armazenamento potencialmente problemáticas.

Deste modo, torna-se importante dispor de uma solução que permita reunir, organizar e consultar esta informação de forma estruturada e acessível.


## 1.3 Solução proposta

O ChemSafe consiste no desenvolvimento de um sistema de informação destinado à gestão centralizada de produtos químicos e da informação associada às suas características, perigos e armazenamento.

A solução assenta numa base de dados relacional, responsável por organizar e relacionar a informação relativa aos produtos químicos, propriedades físico-químicas, classificações de perigo, Fichas de Dados de Segurança, locais de armazenamento e incompatibilidades documentadas.

O sistema permitirá registar, atualizar, pesquisar e consultar produtos químicos, aceder à informação de segurança disponível e acompanhar as quantidades e localizações registadas no inventário. Adicionalmente, procurará identificar situações potencialmente problemáticas através da consulta de incompatibilidades documentadas entre produtos, apresentando alertas informativos ao utilizador, sem bloquear automaticamente as operações.

A aplicação contará com uma interface web desenvolvida em React, procurando proporcionar uma experiência de utilização intuitiva e facilitar o acesso às funcionalidades e à informação disponibilizada pelo sistema.


## 1.4 Utilizadores e funcionalidades previstas

O ChemSafe destina-se a utilizadores envolvidos na gestão e utilização de produtos químicos em contexto laboratorial e académico — como alunos, professores, investigadores e técnicos de laboratório —, estruturando-se com base num modelo de controlo de acessos por papéis que distingue dois perfis principais:

Utilizador Comum: 
- Focado na vertente operacional do dia a dia, este utilizador interage com o sistema na criação de contas e por consequência perfis, podendo realizar a consulta de produtos químicos na biblioteca e criar listas pessoais.
- Este também pode pesquisar compostos químicos com perigos associados, acessar as Fichas de Dados de Segurança (FDS) e consultar respetivas incompatibilidades. O acesso do Utilizador Comum aos dados do catálogo e do armazenamento é apenas de leitura.

Administrador: 
- Acumula todas as permissões de utilização comum e assume a exclusividade sobre a gestão das diferentes contas do sistema e gestão estrutural do catálogo, à qual abrange o registo, atualização e remoção de produtos químicos, classificações de perigo GHS/CLP, documentação FDS e validação de incompatibilidades químicas.
- Cabe-lhe também a gestão dos locais de armazenamento, assegurando o registo e a organização hierárquica dos espaços físicos da instituição, bem como a associação dos produtos a esses locais e a atualização dessas associações.



## 1.5 Necessidades e objetivos

### Necessidades

O desenvolvimento do ChemSafe procura responder às seguintes necessidades:

- Centralizar a informação relativa aos produtos químicos;
- Facilitar o acesso aos dados de identificação, propriedades físico-químicas e perigos associados;
- Permitir a consulta das Fichas de Dados de Segurança (FDS);
- Conhecer a localização e as quantidades registadas dos produtos nos diferentes espaços de armazenamento;
- Identificar incompatibilidades químicas documentadas entre produtos;
- Melhorar a organização, consistência e fiabilidade da informação disponível.

### Objetivos

Para responder às necessidades identificadas, o projeto pretende:

- Conceber e implementar uma base de dados relacional que represente adequadamente as entidades e relações necessárias à gestão da informação;
- Desenvolver operações de criação, consulta, atualização e remoção dos principais registos do sistema;
- Implementar mecanismos de validação que contribuam para a integridade e consistência dos dados;
- Permitir a consulta dos dados de identificação, propriedades, perigos e FDS associados a cada produto;
- Disponibilizar mecanismos de pesquisa e consulta do inventário, incluindo a localização e as quantidades registadas dos produtos;
- Implementar mecanismos de identificação de incompatibilidades documentadas entre produtos, incluindo situações em que se encontram associados ao mesmo espaço de armazenamento;
- Desenvolver uma interface web intuitiva que facilite a utilização do sistema e o acesso às suas funcionalidades principais.

### Tabela de rastreabilidade entre necessidades e objetivos

Tabela que estabelece uma correspondência explícita entre necessidades e objetivos.

| N-ID | Necessidade | O-ID |Objetivo associado |
|---|---|---|---|
| N01 | Centralização da informação|	O1 |Implementar uma base de dados relacional|
| N02|	Acesso facilitado à informação química|	O2 | Implementar mecanismos de consulta|
|N03|	Consulta de informação de segurança|	O3| Disponibilizar perigos e FDS|
| N04|	Conhecimento do inventário e armazenamento|	O4 | Consultar quantidades e localizações|
| N05|	Identificação de incompatibilidades|	O5| Implementar mecanismos de identificação e alerta|
| N06|	Fiabilidade da informação	|O6| Implementar validação e integridade de dados|

## 1.6 Regras e validações previstas

Durante o desenvolvimento serão consideradas regras destinadas a garantir a integridade, consistência e qualidade da informação:
- O número CAS, quando aplicável, deverá respeitar o formato e as regras de validação correspondentes;
- Os campos considerados essenciais para a identificação dos produtos deverão ser de preenchimento obrigatório;
- As associações entre produtos e perigos deverão possuir informação que permita identificar a respetiva fonte documental;
- As incompatibilidades registadas deverão identificar os produtos envolvidos e a respetiva fonte de informação;
- Cada registo de armazenamento deverá estar associado a um produto e a um local existentes no sistema;
- As operações de gestão deverão respeitar as permissões atribuídas à conta autenticada;
- A eliminação de registos deverá respeitar as dependências existentes entre as diferentes entidades, evitando a perda ou inconsistência de informação relacionada.

Adicionalmente, o sistema deverá permitir identificar situações em que produtos com incompatibilidades documentadas estejam associados ao mesmo local de armazenamento, apresentando essa informação ao utilizador.


## 1.7 Âmbito e limitações

**Funcionalidades incluídas no âmbito**

O projeto contempla o desenvolvimento de uma aplicação web funcional, suportada por uma base de dados relacional, incluindo as funcionalidades de gestão de produtos químicos, perigos, Fichas de Dados de Segurança, locais de armazenamento, incompatibilidades e contas de utilizador.

O ChemSafe permite registar e consultar quantidades e localizações, mas não pretende implementar funcionalidades avançadas de movimentação, aprovisionamento, encomendas ou gestão logística.

**Limitações**

A identificação de incompatibilidades será limitada à informação documentada e introduzida no sistema, não sendo efetuada uma avaliação química autónoma dos produtos.

O ChemSafe constitui uma ferramenta de apoio à consulta e organização da informação, não substituindo as Fichas de Dados de Segurança, os procedimentos de segurança aplicáveis ou a avaliação de profissionais responsáveis.

## 1.8 Glossário

- **Produto químico:** substância pura registada no sistema, identificada através dos respetivos dados de identificação.
- **Perigo:** característica ou classificação associada a um produto químico que representa um potencial risco para a saúde, segurança ou ambiente.
- **Ficha de Dados de Segurança (FDS):** documento que reúne informação sobre as propriedades, perigos, medidas de prevenção, manuseamento, armazenamento e procedimentos de emergência relativos a um produto químico.
- **Incompatibilidade:** relação entre dois produtos químicos cuja combinação ou armazenamento conjunto é identificado como potencialmente perigoso numa fonte documental.
- **Local de armazenamento:** espaço físico destinado ao armazenamento de produtos químicos, podendo representar diferentes níveis de organização, como edifícios, salas, armários ou prateleiras.
- **Armazenamento:** associação entre um produto químico e um determinado local físico onde este se encontra guardado.

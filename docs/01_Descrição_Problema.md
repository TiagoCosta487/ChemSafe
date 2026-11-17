# Descrição do problema

## 1.1 Contexto

Laboratórios, instituições de investigação e instalações industriais utilizam diariamente diversos produtos químicos, cada um com características, propriedades, perigos e requisitos de armazenamento específicos.
A gestão destes produtos exige o acesso a diferentes tipos de informação, nomeadamente dados de identificação, classificações de perigo, Fichas de Dados de Segurança (FDS), incompatibilidades conhecidas e respetivas localizações de armazenamento.

Contudo, esta informação encontra-se frequentemente distribuída por documentos, folhas de cálculo e outros registos independentes, dificultando a sua organização, atualização e consulta.

## 1.2 Problema identificado

A ausência de um sistema centralizado para a gestão de produtos químicos pode originar diversas dificuldades:

- Dificuldade em consultar rapidamente os dados de identificação, propriedades e perigos associados a cada produto;
- Dificuldade em localizar e identificar as Fichas de Dados de Segurança correspondentes aos produtos;
- Falta de controlo sobre a localização física dos produtos e a sua distribuição pelos diferentes espaços de armazenamento;
- Dificuldade em identificar relações de incompatibilidade entre produtos armazenados no mesmo espaço;
- Maior probabilidade de utilização de informação desatualizada ou incompleta.

Estas dificuldades representam não só um problema de organização e eficiência, mas também uma preocupação ao nível da segurança. A ausência de informação acessível sobre os perigos e as incompatibilidades dos produtos pode contribuir para práticas inadequadas de armazenamento e manuseamento.

Deste modo, torna-se importante dispor de uma solução que permita reunir, organizar e consultar esta informação de forma estruturada e acessível.


## 1.3 Solução proposta

O ChemSafe consiste no desenvolvimento de um sistema de informação destinado à gestão centralizada de produtos químicos e da informação associada à sua utilização e armazenamento.

A solução assenta numa base de dados relacional, responsável por organizar e relacionar os dados dos produtos químicos, os perigos associados, as respetivas Fichas de Dados de Segurança, os locais de armazenamento e as incompatibilidades documentadas.

O sistema permitirá registar, atualizar, pesquisar e consultar produtos químicos, identificar os respetivos perigos e aceder às fichas de segurança disponíveis. Permitirá igualmente acompanhar a distribuição dos produtos pelos diferentes locais de armazenamento e consultar incompatibilidades documentadas entre produtos.

A aplicação contará com uma interface web desenvolvida em React, procurando proporcionar uma experiência de utilização intuitiva e facilitar o acesso à informação.


## 1.4 Utilizadores previstos

O ChemSafe destina-se a utilizadores envolvidos na gestão e utilização de produtos químicos, como alunos, professores, investigadores e técnicos de laboratório, podendo distinguir-se as seguintes funções:

| Utilizador | Utilização principal |
|:---|:---|
| Administrador | Gestão das contas, permissões e informação geral do sistema. |
| Utilizador comum | Criação de conta, pesquisa de compostos químicos com perigos associados e criação/gestão de listas |


## 1.5 Funcionalidades previstas

O sistema deverá disponibilizar as seguintes funcionalidades:

- **Gestão de produtos químicos:** registo, consulta, atualização e remoção de produtos, incluindo dados de identificação como nome, fórmula química e número CAS.
- **Gestão de perigos:** registo e associação das diferentes classificações de perigo aos produtos químicos.
- **Gestão de Fichas de Dados de Segurança:** associação de FDS aos respetivos produtos, permitindo consultar e atualizar a documentação disponível.
- **Gestão de locais de armazenamento:** registo e organização hierárquica dos espaços físicos destinados ao armazenamento de produtos químicos.
- **Gestão do armazenamento:** associação dos produtos aos respetivos locais, permitindo consultar a sua localização.
- **Gestão de incompatibilidades:** registo e consulta de incompatibilidades documentadas entre produtos químicos, com indicação da respetiva fonte de informação.
- **Gestão de contas e perfis:** criação e gestão de contas de utilizador, autenticação e organização da informação associada aos respetivos perfis.

## 1.6 Necessidades e objetivos

**Necessidades**

O desenvolvimento do ChemSafe procura responder às seguintes necessidades:
- Centralizar a informação relativa aos produtos químicos;
- Facilitar o acesso aos dados de identificação, propriedades e perigos;
- Permitir a consulta das Fichas de Dados de Segurança;
- Conhecer a localização dos produtos nos diferentes espaços de armazenamento;
- Identificar incompatibilidades documentadas entre produtos;
- Melhorar a organização e a fiabilidade da informação disponível.

**Objetivos**

Para responder às necessidades identificadas, o projeto pretende:
- Conceber e implementar uma base de dados relacional que represente adequadamente as entidades e relações necessárias à gestão da informação;
- Desenvolver operações de criação, consulta, atualização e remoção dos registos principais;
- Implementar mecanismos de validação que assegurem a integridade e a consistência dos dados;
- Permitir a consulta dos perigos e das FDS associados a cada produto;
- Disponibilizar mecanismos de pesquisa e consulta da localização dos produtos;
- Permitir identificar incompatibilidades documentadas entre produtos, incluindo aqueles que se encontram associados ao mesmo local de armazenamento;
- Desenvolver uma interface web intuitiva que facilite a utilização do sistema e o acesso às funcionalidades principais.

## 1.7 Regras e validações previstas

Durante o desenvolvimento serão consideradas regras destinadas a garantir a integridade, consistência e qualidade da informação:

- O número CAS, quando aplicável, deverá respeitar o formato e as regras de validação correspondentes;
- Os campos considerados essenciais para a identificação dos produtos deverão ser de preenchimento obrigatório;
- As associações entre produtos e perigos deverão possuir informação que permita identificar a respetiva fonte documental;
- As incompatibilidades registadas deverão identificar os produtos envolvidos e a respetiva fonte de informação;
- Cada registo de armazenamento deverá estar associado a um produto e a um local existentes no sistema;
- As operações de gestão deverão respeitar as permissões atribuídas à conta autenticada;
- A eliminação de registos deverá respeitar as dependências existentes entre as diferentes entidades, evitando a perda ou inconsistência de informação relacionada.

Adicionalmente, o sistema deverá permitir identificar situações em que produtos com incompatibilidades documentadas estejam associados ao mesmo local de armazenamento, apresentando essa informação ao utilizador.


## 1.8 Âmbito e limitações

**Funcionalidades incluídas no âmbito**

O projeto contempla o desenvolvimento de uma aplicação web funcional, suportada por uma base de dados relacional, incluindo as funcionalidades de gestão de produtos químicos, perigos, Fichas de Dados de Segurança, locais de armazenamento, incompatibilidades e contas de utilizador.

**Funcionalidades excluídas do âmbito**

Não fazem parte dos objetivos da versão atual do projeto, podendo ser consideradas em desenvolvimentos futuros:

- Implementação de alertas automáticos relativos à validade ou atualização das FDS;
- Gestão avançada de stocks e controlo de quantidades;
- Leitura de códigos de barras ou códigos QR;
- Integração com sistemas externos de gestão laboratorial;
- Determinação automática de compatibilidade química através de cálculos ou análise das propriedades dos produtos.

**Restrições tecnológicas**

A interface da aplicação será desenvolvida utilizando React, sendo a informação armazenada numa base de dados relacional MySQL.

**Limitações**

A identificação de incompatibilidades será limitada à informação documentada e introduzida no sistema, não sendo efetuada uma avaliação química autónoma dos produtos.

O ChemSafe constitui uma ferramenta de apoio à consulta e organização da informação, não substituindo as Fichas de Dados de Segurança, os procedimentos de segurança aplicáveis ou a avaliação de profissionais responsáveis.

## 1.9 Glossário

- **Produto químico:** substância ou mistura registada no sistema, identificada através dos respetivos dados de identificação.
- **Perigo:** característica ou classificação associada a um produto químico que representa um potencial risco para a saúde, segurança ou ambiente.
- **Ficha de Dados de Segurança (FDS):** documento que reúne informação sobre as propriedades, perigos, medidas de prevenção, manuseamento, armazenamento e procedimentos de emergência relativos a um produto químico.
- **Incompatibilidade documentada:** relação entre dois produtos químicos cuja combinação ou armazenamento conjunto é identificado como potencialmente perigoso numa fonte documental.
- **Local de armazenamento:** espaço físico destinado ao armazenamento de produtos químicos, podendo representar diferentes níveis de organização, como edifícios, salas, armários ou prateleiras.
- **Armazenamento:** associação entre um produto químico e um determinado local físico onde este se encontra guardado.

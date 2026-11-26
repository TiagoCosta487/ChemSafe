# ChemSafe

## Regras para o projeto
Link do trabalho/relatorio de IESI: https://elearning.ua.pt/pluginfile.php/976122/mod_resource/content/0/IESI%20—%20Trabalho%20Prático%20Individual%20%28E3%29%20Lista%20de%20Projetos.pdf 

***Entrega final e apresentação: 14 de dezembro de 2026***

**O README deveria ser a porta de entrada do repositório. Alguém que abre o GitHub deve conseguir perceber rapidamente:**
1. O que é o ChemSafe?
2. Que problema pretende resolver?
3. Quais são as funcionalidades principais?
4. Qual é a estrutura do projeto?
5. Onde consultar a documentação?
6. Que tecnologias são utilizadas?
7. Como executar o programa, quando este estiver operacional?

------------------------------------------------------------------------------------------------------------------

O relatório segue a estrutura do trabalho de grupo (TP05), com duas secções a mais: processo de desenvolvimento e testes.

|Componente| O que se entrega| Peso|
|:---|:---|:---|
|**Descrição do problema e requisitos**| Problema em linguagem natural; necessidades, entradas, saídas, pré e pós-condições; requisitos funcionais e não funcionais numerados |15%|
|**Processo de desenvolvimento**| Escolha justificada entre RUP e ágil, com o plano de iterações ou sprints| 5%|
|**Casos de uso**| Diagrama UML e descrição de cada caso de uso (atores, cenário principal, alternativos)| 15%|
|**Diagrama de classes**| Diagrama UML com atributos, métodos, associações e cardinalidades, descrito |10%|
|**Base de dados**| Modelo entidade-relação; tabelas e relações criadas por SQL; dados realistas; consultas com JOIN e agregações; stored procedures; backup da BD |25%|
|**Protótipo**| Mockup dos principais ecrãs, com link e imagensexplicadas no relatório| 10%|
|**Testes**| Casos de teste derivados dos requisitos e casos de uso, com resultados de execução |10%|
|**Repositório e apresentação**| Histórico Git com commits regulares; apresentação e discussão oral |10%|

***Requisitos mínimos da base de dados: pelo menos 5 tabelas, uma relação N:N, 20 registos por tabela principal, 10 consultas e 3 stored procedures.***

--------------------------------------------------------------------------------------------------------------------

## Ferramentas de utilização para o Projeto

|Ferramenta	|Utilização|
|:---|:---|
|**GitHub**	|Repositório, histórico e controlo de versões|
|**MySQL Workbench**|	Base de dados, SQL e diagramas EER|
|**diagrams.net**	|Diagramas UML e casos de uso|
|**Figma**|	Mockups e protótipo visual|
|**React**|	Interface frontend|
|**Node.js**| Backend|
|**MySQL**|	Sistema de gestão de base de dados|

------------------------------------------------------------------------------------------------------------------

# A COISA COMEÇA EFETIVAMENTE AQUI

## 1. O que é o ChemSafe?
O ChemSafe é uma aplicação web destinada à gestão e consulta de produtos químicos em contexto laboratorial ou industrial. O seu objetivo é centralizar informação relevante sobre as substâncias utilizadas, permitindo ao utilizador consultar propriedades físico-químicas, classificações de perigo, Fichas de Dados de Segurança (FDS), quantidades existentes e respetivos locais de armazenamento.

Para além da gestão do inventário, o ChemSafe procura apoiar uma organização mais segura dos produtos químicos através do registo de incompatibilidades documentadas e da identificação de situações potencialmente problemáticas durante o armazenamento. Sempre que aplicável, o sistema apresenta alertas informativos ao utilizador, funcionando como uma ferramenta de apoio à consulta e à tomada de decisão, sem substituir a avaliação humana ou os procedimentos de segurança estabelecidos.

## 2. Problema e motivação

A gestão de produtos químicos implica lidar com informação proveniente de diferentes fontes, como Fichas de Dados de Segurança, documentação técnica, registos internos e bases de dados externas. Quando esta informação se encontra dispersa, torna-se mais difícil manter um registo atualizado dos produtos existentes, das suas propriedades, das quantidades disponíveis e das condições em que são armazenados.

A ausência de uma visão centralizada do inventário pode dificultar a consulta e a identificação de situações que mereçam atenção, particularmente quando existem produtos com incompatibilidades químicas documentadas ou quando a sua localização e quantidade não são facilmente conhecidas.

O ChemSafe procura responder a estas dificuldades através de uma plataforma centralizada que reúne informação relevante sobre os produtos químicos, o inventário e o armazenamento, complementando a gestão habitual com mecanismos de identificação e alerta de potenciais incompatibilidades.

## 3. Funcionalidades principais

**Gestão de produtos químicos:**

-Registo e consulta de produtos químicos numa biblioteca centralizada.
-Organização da informação relativa a cada produto.
-Consulta de propriedades físico-químicas relevantes.

**Informação de segurança:**

-Registo e consulta de classificações de perigo.
-Associação de Fichas de Dados de Segurança (FDS) aos produtos.
-Registo de fontes de informação e respetivas datas de validação, quando aplicável.

**Inventário e armazenamento:**

-Registo das quantidades existentes de cada produto.
-Associação dos produtos a locais de armazenamento.
-Consulta da distribuição dos produtos pelo espaço de armazenamento.

**Incompatibilidades e alertas:**

-Registo de incompatibilidades químicas documentadas.
-Identificação de situações potencialmente problemáticas relacionadas com o armazenamento.
-Apresentação de alertas informativos, sem bloqueio automático das operações.

**Contas e perfis:**

-Gestão de contas de utilizador.
-Organização da utilização através de perfis.
-Possibilidade de criação e gestão de listas individuais por perfil.

## 4. Estrutura do projeto

A organização do repositório acompanha a separação entre documentação, componentes da aplicação, base de dados e testes, sendo ajustada à medida que o desenvolvimento progride.

```
ChemSafe/
├── README.md
├── docs/            # Documentação geral (requisitos, classes, modelo de dados)
    ├── diagramas/   # Diagramas do sistema 
├── database/        # Esquema e scripts SQL (a desenvolver)
├── frontend/        # Interface usando React (a desenvolver)
├── backend/         # Código com Node.js (a desenvolver)
├── src/             # Código da aplicação (a desenvolver)
└── tests/           # Testes (a desenvolver)
```
A estrutura apresentada serve como referência organizacional e poderá sofrer alterações durante o desenvolvimento.

## 5. Documentação

A documentação do ChemSafe encontra-se organizada na pasta docs/, reunindo informação sobre a análise do sistema, requisitos, estrutura conceptual e decisões de modelação.

| Documento | Descrição |
|---|---|
| Análise e requisitos | Descrição do problema, âmbito, necessidades e funcionalidades do sistema | 
| Diagrama de casos de uso | Representação das interações entre utilizadores e o sistema |
| Diagrama de classes | Estrutura conceptual do sistema, incluindo classes, atributos e relações | 
| Modelo de dados | Representação da organização e relações dos dados a armazenar | 
| Documentação complementar | Decisões de projeto, explicações, tabelas e informação de suporte |

Os documentos são desenvolvidos e atualizados de forma progressiva, acompanhando a evolução do projeto e procurando manter a coerência entre os requisitos, a modelação e a implementação.

## 6. Tecnologias e fontes de informação

| Componente | Tecnologia/Fonte | Estado |
|---|---|---|
| Base de dados | MySQL | Em avaliação |
| Back-end | Node.js |Em avaliação |
| Front-end | React |Em avaliação |
| Fontes de dados químicos | PubChem/ NIST WebBook | Em avaliação |

A seleção das tecnologias e fontes externas deverá considerar a adequação ao âmbito do projeto, a acessibilidade da informação, a facilidade de integração e a fiabilidade dos dados disponibilizados.

## 7. Estado do desenvolvimento e execução

*O ChemSafe encontra-se em desenvolvimento. A fase inicial centra-se na definição do âmbito, levantamento de requisitos, identificação das entidades do sistema e modelação da sua estrutura, acompanhada pela documentação das funcionalidades e das relações entre os diferentes componentes.*

*As fases seguintes incluem a consolidação do modelo de dados, desenvolvimento da aplicação, integração das funcionalidades previstas e realização de testes.
As funcionalidades descritas neste README representam o âmbito pretendido para o sistema e não implicam que todas se encontrem atualmente implementadas.*

*O projeto ainda não dispõe de uma versão operacional com um procedimento de instalação e execução consolidado.*
*Quando a implementação estiver preparada para execução local, esta secção incluirá os requisitos necessários, configuração do ambiente, inicialização da base de dados e instruções para executar a aplicação.*

## Autoria

Projeto desenvolvido no âmbito da cadeira Introdução à Engenharia de Software Industrial, durante o ano letivo 2026/2027.

Projeto: ChemSafe
Instituição: Universidade de Aveiro
Autor(es): Tiago Costa, nº 118985




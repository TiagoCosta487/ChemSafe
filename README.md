# ChemSafe

*Programa desenvolvido na cadeira de IESI que terá como objetivo gerir produtos químicos existentes numa indústria ou laboratório, com consulta das suas carateristicas e fichas de segurança. O sistema deve verificar compatibilidade entre produtos quimicos antes de permitir o seu armazenamento conjunto*

## Objetivos dia 16/11:
Construir o diagrama Entidade-Relacionamento

45–60 minutos
- Criar o diagrama no Draw.io.
- Representar as nove entidades.
- Colocar os respetivos atributos.
- Identificar PK e FK.
- Ligar as entidades com as cardinalidades corretas.

4. Completar a descrição do problema e requisitos

30–40 minutos
- Descrever o problema que o ChemSafe pretende resolver.
- Explicar a necessidade do sistema.
- Definir os requisitos funcionais.
- Definir os requisitos não funcionais.

5. Organizar o projeto e preparar a implementação

20–30 minutos
- Organizar os documentos e ficheiros.
- Confirmar a nomenclatura das tabelas.
- Preparar a estrutura inicial do MySQL.
- Fazer uma lista das tabelas que serão implementadas primeiro.

## Regras para o projeto
Link do trabalho/relatorio de IESI: https://elearning.ua.pt/pluginfile.php/976122/mod_resource/content/0/IESI%20—%20Trabalho%20Prático%20Individual%20%28E3%29%20Lista%20de%20Projetos.pdf 

***Entrega final e apresentação: 14 de dezembro de 2026***

Requisitos de informação para o relatorio, duma forma genérica:
|N.º Projeto |31|  
| :---|:---|
|**Contexto e objetivo**| Química: armazenagem de produtos perigosos. Gerir fichas de dados de segurança e localização de produtos químicos |
| **Entidades nucleares**| Produto químico, Ficha de segurança, Perigo, Local de armazenagem, Incompatibilidade|
| **Desafio de conceção**| Impedir armazenagem conjunta de produtos incompatíveis|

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

------------------------------------------------------------------------------------------------------------------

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

## Desenvolvimento em SQL e requisitos do trabalho de IESI
O que terás efetivamente de construir. Quando chegares à implementação, seguiria esta ordem:
|Etapa	|Trabalho|
| :---|:---|
|1|	Criar a base de dados chemsafe|
|2|	Criar as tabelas|
|3|	Definir PK, FK e relações|
|4|	Definir restrições e validações|
|5|	Introduzir dados de teste|
|6|	Desenvolver 10 ou mais consultas SQL|
|7|	Desenvolver 3 ou mais stored procedures|
|8|	Desenvolver funções adicionais|
|9|	Desenvolver triggers quando necessário|
|10|	Efetuar backup da base de dados|

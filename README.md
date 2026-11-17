# ChemSafe

*Programa desenvolvido na cadeira de IESI que terá como objetivo gerir produtos químicos existentes numa indústria ou laboratório, com consulta das suas carateristicas e fichas de segurança. O sistema deve verificar compatibilidade entre produtos quimicos antes de permitir o seu armazenamento conjunto*

**Na realidade, identificam-se duas funcionalidades diferentes que devem existir no sistema:**
1. Inventário geral: representa os produtos químicos efetivamente existentes e armazenados.
2. Listas pessoais: permitem a cada utilizador organizar os produtos químicos que considera relevantes, sem alterar o inventário geral.

## Regras para o projeto
Link do trabalho/relatorio de IESI: https://elearning.ua.pt/pluginfile.php/976122/mod_resource/content/0/IESI%20—%20Trabalho%20Prático%20Individual%20%28E3%29%20Lista%20de%20Projetos.pdf 

***Entrega final e apresentação: 14 de dezembro de 2026***

## Coisas a melhorar (sugestões AI)
1. Avaliação geral da documentação
Documento	A minha avaliação
01 — Descrição do problema	Muito bem desenvolvido
02 — Requisitos	Muito completo, mas precisa de algumas harmonizações
03 — Entidades	Bem estruturado e com boas decisões conceptuais
04 — Entradas e saídas	Completo, embora tenha pequenas redundâncias
05 — Casos de uso	Boa organização, falta desenvolver alguns casos
06 — Classes	Modelo abrangente, com alguns detalhes a uniformizar
07 — Base de dados	Ainda sem conteúdo
08 — Testes	Ainda sem conteúdo
09 — Processo de desenvolvimento	Ainda sem conteúdo

Os três últimos documentos estão efetivamente vazios no ZIP. Isso não significa que tenhas de os tratar todos já, mas são trabalho documental que ainda falta.
2. O que está particularmente bem conseguido
A. A distinção entre biblioteca geral, listas pessoais e inventário

Esta é uma das decisões mais importantes do ChemSafe. Tens três conceitos distintos:
- Biblioteca geral: catálogo de substâncias químicas disponíveis no sistema.
- Listas pessoais: organização de produtos por cada conta, sem alterar a biblioteca.
- Inventário: registo partilhado das quantidades e dos locais onde os produtos estão armazenados.
A distinção está refletida na descrição, nas entidades, nos requisitos e nas relações. É uma boa decisão e evita confusões funcionais.

B. A modelação das incompatibilidades

A classe Incompatibilidade com produto_A_ID e produto_B_ID é adequada à ideia de registar incompatibilidades entre pares de produtos.

Também identificaste corretamente duas regras fundamentais:
- Um produto não pode ser incompatível consigo próprio.
- O par A–B não pode ser duplicado como B–A.
É especialmente positivo que tenhas previsto a normalização do par, com A menor que B, e uma restrição de unicidade.

C. Várias FDS por produto

A relação 1:N entre ProdutoQuimico e FichaSeguranca está bem pensada. Permite guardar diferentes fornecedores, versões e idiomas para o mesmo produto.

Também acrescentaste uma regra de integridade para evitar duplicações por fornecedor, versão e idioma.

D. A hierarquia dos locais

A relação recursiva de LocalArmazenamento permite representar estruturas como:
- Edifício → Laboratório.
- Laboratório → Armário.
- Armário → Prateleira.
A regra que impede ciclos na hierarquia também está identificada. É uma boa preocupação, porque uma simples chave estrangeira não resolve esse problema.

E. A preocupação com a integridade

Os 35 requisitos de integridade são um ponto forte da documentação. Tens regras de entidade, referenciais, domínio e negócio. Isto dá uma base bastante útil para implementar as restrições SQL e preparar os testes.
3. Os pontos que corrigiria antes de considerar a modelação fechada
Aqui estão os aspetos que considero mais importantes. Não são todos erros graves, mas alguns podem provocar incoerências entre o relatório, os diagramas e a implementação.
3.1. A questão mais importante: impedir ou alertar sobre incompatibilidades?
Encontrei uma pequena contradição entre diferentes partes da documentação:
- No README, o objetivo é impedir o armazenamento conjunto de produtos incompatíveis.
- Na descrição do problema, o sistema identifica situações e apresenta essa informação ao utilizador.
- O RF17 determina que o sistema deve alertar o utilizador.
- O UC12 afirma que a funcionalidade impede o armazenamento conjunto.
Estas formulações não significam exatamente a mesma coisa.

A minha recomendação: para a versão atual do ChemSafe, definiria que o sistema deteta e alerta quando se tenta armazenar produtos incompatíveis, mas não bloqueia obrigatoriamente a operação.

Assim, a formulação do UC12 deveria ser ajustada para não prometer uma restrição que o RF17 não estabelece.

Se quiseres efetivamente bloquear o armazenamento, então tens de o estabelecer como requisito funcional e definir o comportamento quando o utilizador tenta realizar a operação.
3.2. O estado de validação das incompatibilidades
O RF12 distingue incompatibilidades validadas das não validadas.

Contudo, na classe Incompatibilidade, tens data_validacao, mas não explicitas se este atributo pode ser nulo.

Eu definiria:
- data_validacao: Date, NULL permitido.
- Sem data de validação: incompatibilidade registada, mas ainda não confirmada.
- Com data de validação: incompatibilidade validada.
Não precisas necessariamente de criar um atributo estado, porque o estado pode ser determinado pela existência ou ausência da data.
3.3. A classe Armazenamento
A classe está corretamente incluída, mas há uma questão funcional importante.

Atualmente, tens:

Armazenamento(produto_ID, local_ID, quantidade, unidade, data_registo, data_validade)

Isto permite que um produto esteja registado em vários locais e que existam vários registos do mesmo produto no mesmo local.

É uma solução perfeitamente possível.

Contudo, tens de decidir se cada registo representa:
- Uma entrada individual de stock/lote;
- Ou simplesmente a quantidade atual de um produto num determinado local.
A diferença é importante. No primeiro caso, faz sentido ter vários registos com datas e validades distintas. No segundo, provavelmente não precisas de vários registos para o mesmo par produto-local.

Pela tua modelação atual, parece-me que estás a aproximar-te da primeira opção, o que é interessante.
3.4. A gestão de contas
No RF01, todas as contas novas são criadas inicialmente com o papel de utilizador comum.

No entanto, no UC01, o ator aparece como Utilizador/Administrador.

Não é propriamente impossível, mas convém esclarecer que o administrador também pode criar uma conta comum, enquanto a criação de uma conta administrativa ou a alteração de papel é uma operação separada e restrita.

Também tens uma pequena questão de uniformização: o RF14 fala em remover contas, enquanto o RF21 permite ao utilizador eliminar a própria conta. Convém explicar que são duas operações com diferentes permissões.
3.5. A uniformização dos diagramas
No documento diagrams/classes.md, já identificas corretamente alguns problemas da representação UML:
- Inclusão de PK e FK nas classes.
- Tratamento pouco uniforme das classes associativas.
- Ausência de nomes de papéis na relação recursiva.
- Tipos de dados alternativos ou indefinidos.
São observações pertinentes. A versão final do diagrama deve refletir as decisões que tomares, em vez de manter apenas a lista de problemas.

4. Casos de uso: é onde ainda tens mais trabalho de documentação
Gostei da organização dos 13 casos de uso e da separação entre Utilizador e Administrador.

O problema não está na quantidade, mas no desenvolvimento textual: tens uma tabela com os 13 casos, mas só desenvolves detalhadamente seis:
- UC04 — Consultar Biblioteca Química.
- UC07 — Gerir Registos de Armazenamento.
- UC09 — Gerir Produtos Químicos.
- UC10 — Gerir Perigos e Classificações GHS.
- UC12 — Gerir Incompatibilidades.
- UC13 — Gerir Locais de Armazenamento.
Faltam, portanto, as especificações textuais de UC01, UC02, UC03, UC05, UC06, UC08 e UC11.

Não precisas de escrever páginas para cada um. Uma especificação curta com ator, pré-condições, fluxo principal, alternativas/exceções e pós-condições será suficiente para manter a documentação consistente.

Há ainda uma correção que faria: UC12 e UC13 devem ser claramente independentes. Na tabela, UC12 aparece como «Gerir incompatibilidades e locais», mas UC13 já é «Gerir locais de armazenamento». Separaria definitivamente a gestão das incompatibilidades da gestão dos locais.
5. Entradas, saídas e descrição do problema
Estão bem estruturadas, mas encontrei três pequenos pormenores:
1. Em 04_Entradas_Saídas.md, tens duas linhas para «Dados de armazenamento». Podem ser reunidas numa única entrada que inclua produto, local, quantidade, unidade e datas.
2. Na descrição do problema, o glossário define produto químico como substância ou mistura. No entanto, a decisão do projeto exclui misturas. Alteraria o glossário para refletir exclusivamente substâncias puras.
3. Na descrição do âmbito, excluis a gestão avançada de stocks, mas manténs a gestão de quantidades e inventário. Eu explicitaria que o ChemSafe inclui um inventário básico, sem gestão avançada de movimentos, encomendas ou aprovisionamento.
São ajustes pequenos, mas melhoram bastante a coerência do relatório.
6. O que falta efetivamente nos documentos
07 — Base de dados
Por desenvolver

Neste documento deverás incluir:
- Descrição do modelo relacional.
- Tabelas, atributos e tipos de dados.
- PK, FK e restrições.
- Decisões de implementação e relações.
  
  08 — Testes
  Por desenvolver
  
  Deverás incluir:
- Casos de teste associados aos requisitos.
- Dados de entrada.
- Resultado esperado.
- Resultado obtido.
- Indicação de aprovação ou falha.
  
  09 — Processo de desenvolvimento
  Por desenvolver
  
  Deverás justificar:
- A escolha entre metodologia ágil e RUP.
- A organização do desenvolvimento.
- As iterações ou sprints.
- O trabalho realizado em cada etapa.

Também reparei que diagrams/base_dados.md ainda contém apenas uma explicação genérica do que é o modelo da base de dados, sem apresentar o diagrama propriamente dito.

Por outro lado, já tens imagens dos diagramas de casos de uso, classes, ER e entradas/saídas. É importante que a versão final dos documentos contenha os diagramas atualizados, não apenas imagens de versões anteriores.
7. A minha ordem de trabalho recomendada
Não tentaria corrigir tudo ao mesmo tempo. Seguiria esta ordem:
1. Fechar as decisões funcionais
   
   Decidir definitivamente se as incompatibilidades geram alertas ou bloqueiam operações; esclarecer o significado dos registos de armazenamento.
2. Harmonizar a documentação
   
   Corrigir as pequenas contradições que identifiquei na descrição, requisitos, entidades e casos de uso.
3. Finalizar os diagramas
   
   Garantir que o diagrama de classes e o ER representam exatamente as mesmas decisões de modelação.
4. Completar os casos de uso
   
   Desenvolver os sete casos que ainda não têm especificação textual.
5. Desenvolver a documentação da base de dados
   
   Aqui entram as tabelas, restrições, SQL e decisões de implementação.
6. Preparar testes e processo de desenvolvimento
   
   Documentar a metodologia escolhida e testar os requisitos implementados.


-------------------------------------------------------------------------------------------------------------------------------------------------------------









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

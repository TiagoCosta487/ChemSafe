# 08 — Testes e Validação

## 1. Introdução

Os testes realizados no ChemSafe têm como objetivo verificar o funcionamento das principais funcionalidades da aplicação, a consistência dos dados armazenados e o cumprimento das regras de acesso definidas.

A validação é importante para identificar erros, confirmar o comportamento esperado das operações e garantir que as funcionalidades destinadas aos administradores não podem ser executadas por utilizadores sem as permissões necessárias.

## 2. Estratégia de testes

A validação do ChemSafe foi organizada em diferentes áreas:

- **Testes funcionais:** verificam se as funcionalidades principais executam corretamente as operações previstas.
- **Testes de validação de dados:** verificam se os dados introduzidos respeitam as condições definidas.
- **Testes de autenticação e autorização:** confirmam a identificação dos utilizadores e a aplicação das permissões associadas aos diferentes papéis.
- **Testes de integração:** verificam a comunicação entre o frontend, o backend e a base de dados, bem como a interação com fontes externas.

Os testes são realizados no ambiente de desenvolvimento, recorrendo a pedidos HTTP, à consulta da base de dados e à utilização da aplicação.

## 3. Ambiente de testes

O ambiente utilizado para o desenvolvimento e validação do ChemSafe inclui:

| Tecnologia ou ferramenta | Utilização |
|---|---|
| MySQL | Armazenamento e consulta dos dados. |
| MySQL Workbench | Verificação da estrutura e dos registos da base de dados. |
| Node.js | Execução do backend. |
| Express | Gestão das rotas e dos pedidos HTTP. |
| React | Desenvolvimento e teste da interface. |
| PowerShell | Envio de pedidos HTTP e verificação das respostas do backend. |
| Visual Studio Code | Desenvolvimento e análise do código. |

## 4. Testes funcionais

A tabela seguinte apresenta os principais testes realizados ou previstos para validar o comportamento do sistema.

| ID | Funcionalidade | Procedimento | Resultado esperado | Estado |
|---|---|---|---|---|
| T01 | Inicialização do backend | Executar `node server.js`. | O servidor inicia e fica disponível na porta configurada. | Verificado |
| T02 | Autenticação | Efetuar login com credenciais válidas. | A conta é autenticada e é disponibilizado um token de acesso. | Verificado |
| T03 | Controlo de permissões | Tentar executar uma operação administrativa sem as permissões necessárias. | A operação é recusada. | Verificado |
| T04 | Gestão de listas | Criar uma lista pessoal e adicionar ou remover um produto. | A lista e os respetivos produtos são atualizados corretamente. | Verificado |
| T05 | Incompatibilidades | Tentar associar um produto a si próprio. | A associação é rejeitada. | Verificado |
| T06 | Validação de produtos | Tentar associar uma incompatibilidade a um produto inexistente. | A operação é rejeitada. | Verificado |
| T07 | Integração PubChem | Pesquisar um composto e criar um candidato para validação. | O composto é registado como candidato pendente. | Verificado |
| T08 | Aprovação PubChem | Aprovar um candidato através de uma conta administradora. | O produto é adicionado ao catálogo principal. | Verificado |
| T09 | Validação de quantidades | Tentar registar uma quantidade nula ou negativa. | A aplicação rejeita valores que não sejam positivos. | Por validar |
| T10 | Duplicação de listas | Criar duas listas com o mesmo nome na mesma conta. | A duplicação é impedida. | Por validar |
| T11 | Hierarquia de locais | Tentar criar uma relação hierárquica que origine um ciclo. | A operação é rejeitada. | Por validar |
| T12 | Gestão de FDS | Consultar e verificar os documentos associados aos produtos. | São apresentados os documentos e respetivos metadados. | Por validar |

Os testes assinalados como verificados correspondem a funcionalidades já experimentadas durante o desenvolvimento. Os restantes devem ser executados e confirmados antes da entrega final.

## 5. Resultados e observações

Os testes realizados permitiram confirmar o funcionamento de várias funcionalidades do backend, nomeadamente a inicialização do servidor, a autenticação, o controlo de permissões, a gestão de listas pessoais e a validação de incompatibilidades.

Foi também verificado o fluxo de integração com o PubChem, desde a pesquisa de compostos até à criação de candidatos e respetiva aprovação administrativa.

Durante o desenvolvimento foram identificados e corrigidos problemas relacionados com a autenticação, a utilização de tokens e a aplicação das permissões administrativas.

A realização destes testes permitiu melhorar a estabilidade do backend e confirmar o funcionamento de operações importantes para o projeto.

## 6. Limitações dos testes

Apesar das validações realizadas, nem todas as funcionalidades foram ainda submetidas a uma bateria completa de testes.

Em particular, é necessário aprofundar a validação da interface, da integração entre frontend e backend, da gestão de Fichas de Dados de Segurança e das operações relacionadas com os locais e registos de armazenamento.

Também é importante testar diferentes situações de erro, incluindo dados inválidos, campos em falta, acessos não autorizados e tentativas de duplicação de registos.

Assim, os resultados apresentados devem ser entendidos como uma validação do estado de desenvolvimento do projeto, e não como uma certificação de ausência de erros.

## 7. Considerações finais

Os testes constituem uma etapa essencial do desenvolvimento do ChemSafe, permitindo verificar se as funcionalidades implementadas correspondem aos requisitos definidos.

A validação realizada até ao momento confirmou o funcionamento de várias operações fundamentais, mas continua a ser necessário executar testes adicionais, sobretudo na interface e na integração global dos diferentes componentes.

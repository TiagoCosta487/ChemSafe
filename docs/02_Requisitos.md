# Requisitos do ChemSafe

## 1. Introdução

Este documento apresenta os requisitos funcionais e não funcionais do ChemSafe, tendo em conta as funcionalidades implementadas na aplicação.

Os requisitos descrevem o comportamento esperado do sistema e servem de referência para a implementação, validação e testes.

## 2. Requisitos funcionais

## Requisitos Funcionais

| ID | Requisito | Perfil |
|---|---|---|
| RF01 | O sistema deve permitir registar uma conta e iniciar sessão com email e palavra-passe. | Utilizador/Administrador |
| RF02 | O sistema deve permitir consultar e atualizar o perfil e as preferências (nome e idioma). | Utilizador/Administrador |
| RF03 | O sistema deve distinguir utilizadores comuns de administradores e restringir as operações administrativas ao administrador. | Utilizador/Administrador |
| RF04 | O sistema deve permitir consultar e pesquisar o catálogo de produtos químicos por nome, CAS, fórmula ou identificador PubChem. | Utilizador/Administrador |
| RF05 | O sistema deve apresentar o detalhe de cada produto: identificação, propriedades físico-químicas, perigos GHS, FDS e incompatibilidades. | Utilizador/Administrador |
| RF06 | O utilizador deve poder criar, editar e eliminar as suas listas pessoais (nome, descrição e cor) e adicionar ou remover produtos. | Utilizador/Administrador |
| RF07 | O sistema deve garantir que cada utilizador só acede às suas próprias listas. | Utilizador/Administrador |
| RF08 | O sistema deve permitir consultar os locais de armazenamento, a sua hierarquia e os produtos e quantidades registados em cada um. | Utilizador/Administrador |
| RF09 | O administrador deve poder criar, editar, eliminar e importar locais de armazenamento. | Administrador |
| RF10 | O administrador deve poder criar, atualizar e eliminar registos de armazenamento (produto, local, quantidade, unidade e validade). | Administrador |
| RF11 | O sistema deve permitir consultar as FDS de um produto e abrir o respetivo PDF. | Utilizador/Administrador |
| RF12 | O administrador deve poder criar, editar e eliminar FDS, indicando o âmbito de aplicação (substância pura, solução ou mistura), a concentração e a pureza. | Administrador |
| RF13 | O administrador deve poder validar ou rejeitar FDS e incompatibilidades, ficando o estado de validação visível. | Administrador |
| RF14 | O sistema deve permitir consultar as incompatibilidades registadas, globalmente ou por produto, com a respetiva fonte e classificação. | Utilizador/Administrador |
| RF15 | O administrador deve poder registar e eliminar incompatibilidades entre dois produtos. | Administrador |
| RF16 | O sistema deve apresentar alertas informativos quando produtos com incompatibilidades documentadas estão registados no mesmo local, sem bloquear a operação. | Utilizador/Administrador |
| RF17 | O administrador deve poder pesquisar substâncias no PubChem e analisar, editar, aprovar ou rejeitar os candidatos, evitando produtos duplicados. | Administrador |
| RF18 | O sistema deve disponibilizar operações de consulta a fontes externas (NIST, ECHA e CAMEO). | Utilizador/Administrador |
| RF19 | O sistema deve identificar a fonte de todos os dados externos apresentados ou importados. | Utilizador/Administrador |
| RF20 | O sistema deve disponibilizar a interface nos idiomas português, inglês e espanhol. | Utilizador/Administrador |




## 3. Requisitos não funcionais

## Requisitos Não Funcionais

| ID | Categoria | Requisito |
|---|---|---|
| RNF01 | Usabilidade | A interface deve ter uma organização clara e ser utilizável sem conhecimentos de programação. |
| RNF02 | Segurança | As rotas protegidas devem exigir autenticação, e as operações administrativas devem ser verificadas no backend. |
| RNF03 | Proteção de credenciais | As palavras-passe devem ser guardadas apenas sob a forma de hash, e os erros do backend não devem expor credenciais. |
| RNF04 | Integridade | As relações entre produtos, listas, perigos, FDS e armazenamento devem respeitar as restrições da base de dados (secção 4). |
| RNF05 | Manutenção | O código deve manter a separação entre frontend, backend e base de dados. |
| RNF06 | Compatibilidade | A aplicação deve poder ser executada em Windows com Node.js e MySQL instalados. |
| RNF07 | Rastreabilidade | Os dados vindos de fontes externas devem conservar a identificação da origem. |


## 4. Requisitos de integridade

## Regras de Integridade

| ID | Tipo | Regra |
|---|---|---|
| RI01 | Entidade | Cada tabela tem chave primária; o email de uma conta é único; o CAS e o identificador PubChem não se repetem quando preenchidos. |
| RI02 | Referencial | Perfis, listas, registos de armazenamento, FDS, incompatibilidades, perigos de produto e referências devem referir contas, produtos, perigos ou locais existentes. |
| RI03 | Domínio | A quantidade de um registo de armazenamento não pode ser negativa. |
| RI04 | Domínio | A temperatura mínima de um local não pode exceder a máxima, quando ambas existem. |
| RI05 | Domínio | O papel da conta, o estado físico e os estados de validação só aceitam os valores definidos no modelo. |
| RI06 | Negócio | Uma incompatibilidade liga dois produtos distintos e o mesmo par não pode repetir-se numa ordem inversa. |
| RI07 | Negócio | Cada FDS indica o âmbito de aplicação (substância pura, solução, mistura ou não determinado). |
| RI08 | Negócio | A validação de uma FDS ou de uma incompatibilidade fica explícita no respetivo estado. |
| RI09 | Negócio | A ausência de um registo de incompatibilidade não significa compatibilidade confirmada. |


Os dados pendentes de validação devem ser interpretados com cautela. A classificação de perigo e a compatibilidade podem depender da concentração, pureza, forma física, fornecedor e condições de utilização.

A informação demonstrativa ou ainda não validada não deve ser utilizada como única base para decisões reais de armazenamento ou manuseamento.

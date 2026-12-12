# Requisitos do ChemSafe

## 1. Introdução

Este documento apresenta os requisitos funcionais e não funcionais do ChemSafe, tendo em conta as funcionalidades implementadas na aplicação.

Os requisitos descrevem o comportamento esperado do sistema e servem de referência para a implementação, validação e testes.

## 2. Requisitos funcionais

### 2.1. Contas e autenticação

- **RF01** – O sistema deve permitir o registo de uma conta de utilizador.
- **RF02** – O sistema deve permitir iniciar sessão através do email e da palavra-passe.
- **RF03** – O sistema deve validar as credenciais antes de conceder acesso.
- **RF04** – O sistema deve permitir consultar os dados do perfil autenticado.
- **RF05** – O sistema deve permitir atualizar os dados de perfil e as preferências disponibilizadas.
- **RF06** – O sistema deve distinguir utilizadores comuns de administradores.
- **RF07** – O sistema deve restringir as operações administrativas a contas com esse papel.

### 2.2. Catálogo de produtos químicos

- **RF08** – O sistema deve disponibilizar a consulta do catálogo de produtos químicos.
- **RF09** – O sistema deve permitir pesquisar produtos por critérios de identificação.
- **RF10** – O sistema deve disponibilizar o detalhe de cada produto.
- **RF11** – O detalhe de um produto deve apresentar os dados de identificação e as propriedades físico-químicas disponíveis.
- **RF12** – O sistema deve permitir consultar os perigos associados a um produto.
- **RF13** – O sistema deve permitir consultar as FDS associadas a um produto.
- **RF14** – O sistema deve permitir consultar as incompatibilidades associadas a um produto.

### 2.3. Listas pessoais

- **RF15** – O utilizador deve poder criar listas pessoais.
- **RF16** – O utilizador deve poder consultar as suas listas.
- **RF17** – O utilizador deve poder alterar o nome, a descrição e a cor de uma lista.
- **RF18** – O utilizador deve poder adicionar produtos às suas listas.
- **RF19** – O utilizador deve poder remover produtos das suas listas.
- **RF20** – O utilizador deve poder eliminar as suas listas.
- **RF21** – O sistema deve impedir que um utilizador aceda às listas privadas de outra conta.

### 2.4. Locais de armazenamento

- **RF22** – O sistema deve permitir consultar os locais de armazenamento.
- **RF23** – O sistema deve permitir consultar a organização hierárquica dos locais.
- **RF24** – O administrador deve poder criar locais de armazenamento.
- **RF25** – O administrador deve poder editar locais existentes.
- **RF26** – O administrador deve poder eliminar locais, respeitando as dependências existentes.
- **RF27** – O administrador deve poder importar locais através do mecanismo disponibilizado pela aplicação.

### 2.5. Registos de armazenamento

- **RF28** – O sistema deve permitir consultar os produtos associados a cada local.
- **RF29** – O sistema deve permitir consultar os registos de armazenamento de um produto.
- **RF30** – O administrador deve poder criar registos de armazenamento.
- **RF31** – O administrador deve poder atualizar registos de armazenamento.
- **RF32** – O administrador deve poder eliminar registos de armazenamento.
- **RF33** – Cada registo deve indicar o produto, o local, a quantidade e a unidade.
- **RF34** – O sistema deve permitir registar uma data de validade quando aplicável.

### 2.6. Fichas de Dados de Segurança

- **RF35** – O sistema deve permitir consultar as FDS associadas a um produto.
- **RF36** – O administrador deve poder criar registos de FDS.
- **RF37** – O administrador deve poder editar e eliminar registos de FDS.
- **RF38** – O sistema deve disponibilizar o documento PDF quando este existe.
- **RF39** – O sistema deve registar o âmbito de aplicação da FDS, quando conhecido.
- **RF40** – O sistema deve permitir indicar concentração, unidade de concentração, pureza e forma de apresentação, quando aplicável.
- **RF41** – O administrador deve poder alterar o estado de validação da FDS.

### 2.7. Incompatibilidades

- **RF42** – O sistema deve permitir consultar as incompatibilidades registadas.
- **RF43** – O sistema deve permitir consultar as incompatibilidades associadas a um produto.
- **RF44** – O administrador deve poder registar incompatibilidades entre dois produtos.
- **RF45** – O administrador deve poder validar ou atualizar o estado de validação de uma incompatibilidade.
- **RF46** – O administrador deve poder eliminar registos de incompatibilidade.
- **RF47** – Cada incompatibilidade deve identificar a fonte e a classificação registada.
- **RF48** – O sistema deve apresentar alertas informativos quando os registos de armazenamento indicam a presença, no mesmo local, de produtos com incompatibilidades documentadas.
- **RF49** – Os alertas de incompatibilidade não devem bloquear automaticamente operações de armazenamento.

### 2.8. PubChem

- **RF50** – O sistema deve permitir pesquisar informação de substâncias no PubChem.
- **RF51** – O sistema deve permitir analisar candidatos provenientes do PubChem.
- **RF52** – O administrador deve poder consultar os candidatos pendentes.
- **RF53** – O administrador deve poder editar os dados de um candidato antes da decisão.
- **RF54** – O administrador deve poder aprovar um candidato.
- **RF55** – O administrador deve poder rejeitar um candidato, indicando o motivo quando aplicável.
- **RF56** – A aprovação deve permitir criar o respetivo produto no catálogo, evitando duplicações.

### 2.9. Outras fontes externas

- **RF57** – O sistema deve disponibilizar operações de pesquisa no NIST.
- **RF58** – O sistema deve disponibilizar operações de consulta no serviço ECHA implementado.
- **RF59** – O sistema deve permitir consultar informação de reatividade e compatibilidade disponibilizada através da integração CAMEO.
- **RF60** – O sistema deve identificar a fonte dos dados externos apresentados ou importados.

Estes requisitos não significam que todas as fontes estejam sincronizadas automaticamente ou que todos os seus dados sejam importados para a base de dados.

## 3. Requisitos não funcionais

- **RNF01 – Usabilidade:** a interface deve apresentar uma organização clara e permitir o acesso às funcionalidades sem exigir conhecimentos de programação.
- **RNF02 – Segurança:** as rotas protegidas devem exigir autenticação.
- **RNF03 – Controlo de acesso:** as operações administrativas devem ser verificadas no backend.
- **RNF04 – Proteção de credenciais:** as palavras-passe devem ser armazenadas através de hashes.
- **RNF05 – Integridade:** as relações entre produtos, listas, perigos, FDS e armazenamento devem respeitar as restrições da base de dados.
- **RNF06 – Manutenção:** o código deve manter a separação entre frontend, backend e base de dados.
- **RNF07 – Compatibilidade:** a aplicação deve poder ser executada num ambiente Windows com Node.js e MySQL instalados.
- **RNF08 – Rastreabilidade:** a informação proveniente de fontes externas deve conservar a identificação da origem sempre que possível.
- **RNF09 – Internacionalização:** a interface deve disponibilizar os idiomas suportados pela aplicação.
- **RNF10 – Fiabilidade:** erros de comunicação ou de acesso à base de dados devem ser tratados pelo backend sem expor credenciais.

## 4. Requisitos de integridade

### 4.1. Integridade de entidade

- Cada tabela deve possuir uma chave primária.
- Os identificadores devem ser únicos.
- O email de uma conta não pode ser repetido.
- O identificador CAS e o identificador PubChem não devem ser duplicados quando preenchidos.
- Uma lista deve ter um identificador próprio e pertencer a uma conta.

### 4.2. Integridade referencial

- Um perfil deve estar associado a uma conta existente.
- Uma lista deve pertencer a uma conta existente.
- Uma associação em ListaProduto deve referir uma lista e um produto existentes.
- Uma associação em ProdutoPerigo deve referir um produto e um perigo existentes.
- Um registo de armazenamento deve referir um produto e um local existentes.
- Uma FDS deve estar associada a um produto existente.
- Uma incompatibilidade deve referir dois produtos existentes.
- Uma referência de armazenamento deve estar associada a um local existente.

### 4.3. Integridade de domínio

- A quantidade de armazenamento não pode ser negativa.
- As temperaturas mínima e máxima de um local devem respeitar uma ordem coerente, quando ambas são indicadas.
- O estado físico deve pertencer aos valores definidos no modelo.
- Os papéis das contas devem corresponder aos valores permitidos.
- Os estados de validação devem respeitar os valores aceites pela implementação.
- As listas devem possuir uma cor num formato suportado pela interface.

### 4.4. Regras de negócio

- Um utilizador só pode gerir as suas próprias listas.
- Um utilizador comum não pode executar operações administrativas.
- Um candidato PubChem só pode ser aprovado ou rejeitado por um administrador.
- A informação de uma FDS deve manter a distinção entre substância pura, solução, mistura ou âmbito não determinado.
- Uma incompatibilidade deve representar um par de produtos, sem duplicação do mesmo par em ordem inversa.
- A inexistência de um registo de incompatibilidade não deve ser interpretada como compatibilidade confirmada.
- A validação de uma FDS ou incompatibilidade deve ficar explícita através do respetivo estado.

## 5. Considerações sobre a implementação

Os requisitos funcionais são suportados por uma aplicação com frontend React, backend Node.js/Express e base de dados MySQL.

A autenticação é efetuada através de JWT. O backend valida o token e determina o papel da conta antes de permitir o acesso a operações protegidas.

A interface pode ocultar funcionalidades que não pertencem ao papel do utilizador, mas a autorização efetiva é sempre responsabilidade do backend.

A implementação das fontes externas é parcial e deve ser descrita de acordo com as operações realmente disponíveis em cada integração.

## 6. Limitações

O ChemSafe não substitui a avaliação de risco nem garante que a informação de segurança esteja completa ou atualizada.

Os dados pendentes de validação devem ser interpretados com cautela. A classificação de perigo e a compatibilidade podem depender da concentração, pureza, forma física, fornecedor e condições de utilização.

A informação demonstrativa ou ainda não validada não deve ser utilizada como única base para decisões reais de armazenamento ou manuseamento.
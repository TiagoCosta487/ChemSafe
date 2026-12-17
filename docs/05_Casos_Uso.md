# Casos de Uso do ChemSafe

## 1. Introdução

Os casos de uso descrevem as principais interações entre os utilizadores e o ChemSafe.

A aplicação distingue dois atores principais: o utilizador comum e o administrador. O administrador possui as funcionalidades de consulta do utilizador comum e pode executar operações adicionais de gestão.


## 2. Identificação dos casos de uso

| Código | Caso de uso | Ator principal |
|---|---|---|
| UC01 | Registar conta | Utilizador |
| UC02 | Iniciar sessão | Utilizador |
| UC03 | Gerir perfil | Utilizador |
| UC04 | Consultar catálogo e detalhe de produtos | Utilizador |
| UC05 | Consultar informação de segurança | Utilizador |
| UC06 | Gerir listas pessoais | Utilizador |
| UC07 | Consultar armazenamento | Utilizador |
| UC08 | Gerir locais e armazenamento | Administrador |
| UC09 | Gerir Fichas de Segurança | Administrador |
| UC10 | Gerir incompatibilidades | Administrador |
| UC11 | Importar dados de fontes externas | Administrador |

## 3. Descrição dos principais casos de uso

### UC01 — Registar conta
•	 Ator: Utilizador. 
•	 Objetivo: Criar uma conta. 
•	 Pré-condição: O utilizador não tem sessão iniciada. 
•	 Cenário principal: 
1.	O utilizador abre o ecrã de registo e introduz os dados pedidos.
2.	O sistema valida os dados e guarda a palavra-passe em hash.
3.	A conta e o respetivo perfil são criados.
4.	O sistema confirma o registo.
•	 Alternativas: Se o email já estiver registado ou os dados forem inválidos, o registo não é  concluído e o sistema explica o motivo. 
•	 Pós-condição: Existe uma conta com o papel de utilizador.


### UC02 — Iniciar sessão
•	 Ator: Utilizador. 
•	 Objetivo: Autenticar-se. 
•	 Pré-condição: A conta está registada. 
•	 Cenário principal: 
1.	O utilizador introduz o email e a palavra-passe.
2.	O sistema verifica as credenciais.
3.	Se forem válidas, emite um token JWT.
4.	A aplicação mostra as funcionalidades do papel da conta.
•	 Alternativas: Se as credenciais estiverem incorretas, o acesso é recusado. A mensagem é a  mesma quer o email exista quer não, para não revelar que contas existem. 
•	 Pós-condição: O utilizador tem sessão iniciada.


### UC03 — Gerir perfil
•	 Ator: Utilizador. 
•	 Objetivo: Consultar e atualizar o próprio perfil. 
•	 Pré-condição: Sessão iniciada. 
•	 Cenário principal: 
1.	O utilizador abre o perfil e o sistema apresenta os dados da conta.
2.	O utilizador altera os campos disponíveis (nome e idioma).
3.	O sistema valida e guarda as alterações.
•	 Alternativas: Se os dados forem inválidos, nada é guardado. Nenhum utilizador pode alterar o  perfil de outra conta. 
•	 Pós-condição: O perfil fica atualizado.


### UC04 — Consultar catálogo e detalhe de produto
•	 Ator: Utilizador. 
•	 Objetivo: Pesquisar substâncias e consultar a informação disponível sobre cada uma. 
•	 Pré-condição: Sessão iniciada. 
•	 Cenário principal: 
1.	O utilizador abre o catálogo e pesquisa ou seleciona um produto.
2.	O sistema apresenta os resultados.
3.	Ao abrir um produto, são mostrados os dados de identificação e as propriedades físico- químicas.
•	 Alternativas: Se não houver resultados ou se ocorrer um erro de comunicação, o sistema  informa o utilizador. 
•	 Pós-condição: Nenhuma alteração de dados (só consulta).


### UC05 — Consultar informação de segurança
•	 Ator: Utilizador. 
•	 Objetivo: Ver os perigos, as fichas de segurança e as incompatibilidades de um produto. 
•	 Pré-condição: Sessão iniciada e produto existente. 
•	 Cenário principal: 
1.	No detalhe do produto, o utilizador escolhe a secção de perigos, fichas ou incompatibilidades.
2.	O sistema apresenta os registos existentes, com a fonte e o estado de validação.
3.	O utilizador pode abrir o PDF de uma ficha, quando existe.
•	 Alternativas: Se uma secção não tiver registos, o sistema di-lo. A ausência de informação não  significa ausência de perigo. Se o PDF não existir, não é mostrada uma ligação. 
•	 Pós-condição: Nenhuma alteração de dados (só consulta).


### UC06 — Gerir listas pessoais
•	 Ator: Utilizador. 
•	 Objetivo: Organizar produtos em listas próprias. 
•	 Pré-condição: Sessão iniciada. 
•	 Cenário principal: 
1.	O utilizador cria uma lista ou seleciona uma existente.
2.	Altera, se quiser, o nome, a descrição e a cor.
3.	Adiciona ou remove produtos.
4.	O sistema guarda as alterações.
•	 Alternativas: Uma lista que não pertença ao utilizador não pode ser alterada. Um produto não  pode ser adicionado duas vezes à mesma lista. O utilizador pode eliminar listas próprias, e os  produtos não são eliminados. 
•	 Pós-condição: As listas e as suas associações ficam atualizadas.


### UC07 — Consultar armazenamento
•	 Ator: Utilizador. 
•	 Objetivo: Saber onde estão os produtos e em que quantidade. 
•	 Pré-condição: Sessão iniciada. 
•	 Cenário principal: 
1.	O utilizador abre a área de armazenamento.
2.	O sistema apresenta os locais, com os produtos e as quantidades.
3.	O utilizador seleciona um local ou um produto para ver os registos.
4.	(Previsto, ainda não implementado) Quando há produtos com incompatibilidade registada no mesmo local, o sistema mostra um alerta.
•	 Alternativas: Se não houver registos, o sistema informa o utilizador. O utilizador não pode  criar, editar nem eliminar registos. A ausência de alerta não garante que os produtos sejam  compatíveis. 
•	 Pós-condição: Nenhuma alteração de dados (só consulta).


### UC08 — Gerir locais e armazenamento
•	 Ator: Administrador. 
•	 Objetivo: Manter os locais físicos e o inventário. 
•	 Pré-condição: Sessão de administrador iniciada. 
•	 Cenário principal: 
1.	O administrador cria ou seleciona um local e introduz ou altera os seus dados.
2.	Seleciona um produto e um local e indica a quantidade e a unidade.
3.	O sistema valida os dados e guarda o registo.
•	 Alternativas: Se o produto ou o local não existir, ou se a quantidade for inválida (negativa), a  operação é recusada. Um local com dependências não pode ser eliminado. Só pode existir um  registo por par produto/local, por isso, se já existir, é editado. Não são permitidas hierarquias  circulares de locais. 
•	 Pós-condição: Os locais e o inventário ficam atualizados.


### UC09 — Gerir fichas de segurança
•	 Ator: Administrador. 
•	 Objetivo: Manter as fichas de dados de segurança (FDS) dos produtos. 
•	 Pré-condição: Sessão de administrador iniciada e produto existente. 
•	 Cenário principal: 
1.	O administrador seleciona um produto e cria ou edita uma FDS.
2.	Introduz os dados do documento e a sua aplicabilidade (substância pura, solução ou mistura).
3.	O sistema valida os dados e associa a ficha ao produto.
4.	O administrador atualiza o estado de validação (por_verificar, validada ou rejeitada).
•	 Alternativas: Se o documento não existir, a ficha não mostra um PDF inexistente. Se o âmbito  for desconhecido, fica como "não determinado". 
•	Pós-condição: A ficha fica associada ao produto, com o estado de validação registado. Nesta versão, este caso de uso é executado através da API.


### UC10 — Gerir incompatibilidades
•	 Ator: Administrador. 
•	 Objetivo: Registar e validar incompatibilidades entre produtos. 
•	 Pré-condição: Sessão de administrador iniciada e dois produtos existentes. 
•	 Cenário principal: 
1.	O administrador seleciona os dois produtos.
2.	Indica a classificação, o motivo, a fonte e, quando aplicável, o âmbito de cada produto.
3.	O sistema valida o par e guarda o registo.
4.	O administrador pode alterar o estado de validação.
•	 Alternativas: Um produto não pode ser incompatível consigo próprio. O mesmo par não pode  ser duplicado por inversão da ordem. A falta de informação não é convertida em  compatibilidade. 
•	Pós-condição: A incompatibilidade fica registada e pode ser consultada. Nesta versão, este caso de uso é executado através da API.


### UC11 — Importar dados de fontes externas
•	 Ator: Administrador. 
•	Objetivo: Pesquisar substâncias no PubChem e analisá-las antes de as integrar no catálogo.
•	 Pré-condição: Sessão de administrador iniciada e fonte disponível. 
•	 Cenário principal: 
1.	O administrador pesquisa uma substância no PubChem.
2.	O sistema consulta a fonte e apresenta os resultados.
3.	O administrador revê os dados e decide se os integra no catálogo.
4.	Se aprovar, o produto é criado ou atualizado, com a fonte identificada.
•	 Alternativas: Se a substância já existir no catálogo, o sistema evita a duplicação. Se os dados  forem insuficientes ou o administrador os rejeitar, nada é integrado. Se a fonte estiver  indisponível, o sistema mostra uma mensagem. Os dados externos não são tratados como  validados só por terem sido recebidos. 
•	Pós-condição: O catálogo só contém dados aprovados pelo administrador. O NIST, a ECHA e a CAMEO servem apenas para consulta.


As operações administrativas são protegidas no backend, enquanto as operações de consulta são disponibilizadas aos utilizadores autenticados.

Os diagramas UML devem ser atualizados para acompanhar esta lista, evitando representar funcionalidades que já não existem ou que ainda não estão implementadas.

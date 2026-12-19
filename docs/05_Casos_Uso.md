
# 5. Casos de Uso

## 5.1. Introdução

Os casos de uso descrevem as principais interações entre os utilizadores e o ChemSafe, identificando as funcionalidades disponíveis, os intervenientes e os resultados esperados.

O sistema distingue dois atores principais:

- **Utilizador comum:** pode consultar o catálogo, visualizar informação de segurança, gerir listas pessoais e consultar os locais de armazenamento.
- **Administrador:** possui todas as permissões do utilizador comum, acrescidas das operações de gestão e manutenção dos dados do sistema.

O administrador é considerado uma especialização do utilizador comum, pelo que tem acesso às funcionalidades comuns e às operações administrativas.

## 5.2. Atores e permissões

| Funcionalidade | Utilizador comum | Administrador |
|---|:---:|:---:|
| Registar conta | ✓ | ✓ |
| Iniciar sessão | ✓ | ✓ |
| Gerir o próprio perfil | ✓ | ✓ |
| Consultar catálogo e produtos | ✓ | ✓ |
| Consultar perigos, FDS e incompatibilidades | ✓ | ✓ |
| Gerir listas pessoais | ✓ | ✓ |
| Consultar locais e inventário | ✓ | ✓ |
| Gerir locais e armazenamento | ✗ | ✓ |
| Gerir fichas de segurança | ✗ | ✓ |
| Gerir incompatibilidades | ✗ | ✓ |
| Gerir candidatos e importar dados PubChem | ✗ | ✓ |

## 5.3. Identificação dos casos de uso

O ChemSafe possui onze casos de uso principais.

| Código | Caso de uso | Ator principal | Descrição |
|---|---|---|---|
| UC01 | Registar conta | Utilizador | Criar uma conta para aceder ao sistema. |
| UC02 | Iniciar sessão | Utilizador | Autenticar-se e obter acesso conforme o papel. |
| UC03 | Gerir perfil | Utilizador | Consultar e atualizar o próprio perfil. |
| UC04 | Consultar catálogo e detalhe de produto | Utilizador | Pesquisar substâncias e consultar os respetivos dados. |
| UC05 | Consultar informação de segurança | Utilizador | Consultar perigos, FDS e incompatibilidades. |
| UC06 | Gerir listas pessoais | Utilizador | Organizar produtos em listas próprias. |
| UC07 | Consultar armazenamento | Utilizador | Consultar locais, inventário e alertas previstos. |
| UC08 | Gerir locais e armazenamento | Administrador | Gerir espaços físicos e inventário. |
| UC09 | Gerir fichas de segurança | Administrador | Registar, editar e validar FDS. |
| UC10 | Gerir incompatibilidades | Administrador | Registar, editar e validar incompatibilidades. |
| UC11 | Importar dados de fontes externas | Administrador | Pesquisar e analisar informação externa antes da integração. |

## 5.4. Descrição detalhada dos casos de uso

### UC01 — Registar conta

- **Ator:** Utilizador.
- **Objetivo:** Criar uma conta para aceder ao ChemSafe.
- **Pré-condição:** O utilizador não tem uma sessão iniciada.

**Cenário principal:**

1. O utilizador abre o ecrã de registo.
2. Introduz o email e a palavra-passe.
3. O sistema valida os dados recebidos.
4. A palavra-passe é protegida através de hashing.
5. O sistema cria a conta e o respetivo perfil.
6. É apresentada uma confirmação do registo.

**Cenários alternativos:**

- Se o email já estiver registado, o sistema recusa a criação da conta.
- Se os dados forem inválidos, a operação não é concluída e é apresentada uma mensagem explicativa.

**Pós-condição:** Existe uma nova conta com o papel de utilizador.

### UC02 — Iniciar sessão

- **Ator:** Utilizador.
- **Objetivo:** Autenticar-se e obter acesso às funcionalidades autorizadas.
- **Pré-condição:** A conta encontra-se previamente registada.

**Cenário principal:**

1. O utilizador abre o ecrã de autenticação.
2. Introduz o email e a palavra-passe.
3. O sistema verifica as credenciais.
4. Se forem válidas, é emitido um token JWT.
5. A aplicação disponibiliza as funcionalidades correspondentes ao papel da conta.

**Cenários alternativos:**

- Se as credenciais forem incorretas, o acesso é recusado.
- A mensagem de erro não revela se o email existe ou não.
- As tentativas falhadas são limitadas através de mecanismos de proteção.

**Pós-condição:** O utilizador tem uma sessão autenticada.

### UC03 — Gerir perfil

- **Ator:** Utilizador.
- **Objetivo:** Consultar e atualizar os dados do próprio perfil.
- **Pré-condição:** Sessão iniciada.

**Cenário principal:**

1. O utilizador acede à área de perfil.
2. O sistema apresenta os dados da conta.
3. O utilizador altera os campos disponíveis, como o nome e o idioma.
4. O sistema valida os novos valores.
5. As alterações são guardadas.

**Cenários alternativos:**

- Se os dados forem inválidos, as alterações são recusadas.
- O utilizador não pode modificar o perfil de outra conta.

**Pós-condição:** O perfil fica atualizado.

### UC04 — Consultar catálogo e detalhe de produto

- **Ator:** Utilizador.
- **Objetivo:** Pesquisar substâncias químicas e consultar os respetivos dados.
- **Pré-condição:** Sessão iniciada.

**Cenário principal:**

1. O utilizador abre o catálogo.
2. Introduz um termo de pesquisa ou seleciona uma substância.
3. O sistema apresenta os resultados correspondentes.
4. O utilizador seleciona um produto.
5. A aplicação apresenta a identificação e as propriedades físico-químicas disponíveis.

**Cenários alternativos:**

- Se não existirem resultados, o sistema informa o utilizador.
- Se ocorrer um erro de comunicação, é apresentada uma mensagem adequada.

**Pós-condição:** Nenhuma alteração é efetuada na base de dados.

### UC05 — Consultar informação de segurança

- **Ator:** Utilizador.
- **Objetivo:** Consultar os perigos, as Fichas de Dados de Segurança e as incompatibilidades de um produto.
- **Pré-condição:** Sessão iniciada e produto existente.

**Cenário principal:**

1. O utilizador abre o detalhe de uma substância.
2. Seleciona a secção de perigos, fichas de segurança ou incompatibilidades.
3. O sistema apresenta os registos existentes.
4. São disponibilizadas as fontes e os estados de validação.
5. Quando existe um PDF de uma FDS, o utilizador pode abri-lo.

**Cenários alternativos:**

- Se não existirem registos numa determinada secção, o sistema informa o utilizador.
- Se não existir um PDF, não é apresentada uma ligação inexistente.
- A ausência de informação não significa ausência de perigo.

**Pós-condição:** A informação é consultada sem alteração dos registos.

### UC06 — Gerir listas pessoais

- **Ator:** Utilizador.
- **Objetivo:** Organizar substâncias químicas em listas pessoais.
- **Pré-condição:** Sessão iniciada.

**Cenário principal:**

1. O utilizador abre a área de listas.
2. Cria uma nova lista ou seleciona uma existente.
3. Introduz ou altera o nome, a descrição e a cor.
4. Adiciona ou remove produtos químicos.
5. O sistema guarda as alterações.

**Cenários alternativos:**

- Uma lista pertencente a outro utilizador não pode ser consultada ou alterada.
- O mesmo produto não pode ser adicionado duas vezes à mesma lista.
- A eliminação de uma lista não elimina os produtos do catálogo.

**Pós-condição:** As listas e respetivas associações ficam atualizadas.

### UC07 — Consultar armazenamento

- **Ator:** Utilizador.
- **Objetivo:** Consultar os locais onde se encontram os produtos e as respetivas quantidades.
- **Pré-condição:** Sessão iniciada.

**Cenário principal:**

1. O utilizador abre a área de armazenamento.
2. O sistema apresenta a estrutura dos locais.
3. São apresentados os produtos e as quantidades registadas.
4. O utilizador seleciona um local ou produto para consultar os respetivos registos.

**Cenários alternativos:**

- Se não existirem registos, o sistema informa o utilizador.
- O utilizador comum não pode criar, editar ou eliminar locais e registos de armazenamento.
- Os alertas automáticos de incompatibilidade encontram-se previstos, mas ainda não estão implementados.

**Pós-condição:** A informação do armazenamento é consultada sem alterações.

### UC08 — Gerir locais e armazenamento

- **Ator:** Administrador.
- **Objetivo:** Gerir os espaços físicos e o inventário de produtos químicos.
- **Pré-condição:** Sessão de administrador iniciada.

**Cenário principal:**

1. O administrador acede à área de armazenamento.
2. Cria ou seleciona um local.
3. Introduz ou atualiza os dados do espaço.
4. Seleciona o produto e o local pretendidos.
5. Introduz a quantidade, a unidade e, quando aplicável, a validade.
6. O sistema valida os dados e guarda o registo.

**Cenários alternativos:**

- Se o produto ou o local não existir, a operação é recusada.
- Se a quantidade for negativa, o sistema rejeita o registo.
- Um local com dependências não pode ser eliminado.
- Não são permitidas hierarquias circulares.
- A existência de um registo para o mesmo produto e local impede a criação de uma associação duplicada, devendo o registo existente ser atualizado.

**Pós-condição:** Os locais e o inventário ficam atualizados.

### UC09 — Gerir fichas de segurança

- **Ator:** Administrador.
- **Objetivo:** Registar, editar e validar Fichas de Dados de Segurança.
- **Pré-condição:** Sessão de administrador iniciada e produto existente.

**Cenário principal:**

1. O administrador seleciona um produto.
2. Cria ou edita uma FDS.
3. Introduz os dados do documento e o respetivo âmbito de aplicação.
4. Indica, quando aplicável, a concentração e a pureza.
5. O sistema valida os dados.
6. O administrador define o estado da ficha: por verificar, validada ou rejeitada.

**Cenários alternativos:**

- Se o documento não existir, não é disponibilizada uma ligação para um PDF inexistente.
- Se o âmbito de aplicação for desconhecido, pode ser registado como não determinado.

**Pós-condição:** A ficha fica associada ao produto e com o estado de validação registado.

**Nota de implementação:** Na versão atual, a gestão das FDS é realizada através da API, não existindo um ecrã administrativo próprio.

### UC10 — Gerir incompatibilidades

- **Ator:** Administrador.
- **Objetivo:** Registar e validar incompatibilidades entre produtos químicos.
- **Pré-condição:** Sessão de administrador iniciada e existência dos dois produtos.

**Cenário principal:**

1. O administrador seleciona os dois produtos.
2. Indica a classificação, o motivo e a fonte da informação.
3. Define, quando aplicável, o âmbito de cada produto.
4. O sistema valida os dados e guarda o registo.
5. O administrador pode atualizar o estado de validação.

**Cenários alternativos:**

- Um produto não pode ser incompatível consigo próprio.
- O mesmo par não pode ser registado duas vezes por inversão da ordem.
- A ausência de um registo não é interpretada como compatibilidade confirmada.

**Pós-condição:** A incompatibilidade fica registada e disponível para consulta.

**Nota de implementação:** Na versão atual, a gestão das incompatibilidades é realizada através da API, não existindo um ecrã administrativo próprio.

### UC11 — Importar dados de fontes externas

- **Ator:** Administrador.
- **Objetivo:** Pesquisar substâncias no PubChem e analisar os resultados antes da sua integração no catálogo.
- **Pré-condição:** Sessão de administrador iniciada e disponibilidade da fonte externa.

**Cenário principal:**

1. O administrador inicia uma pesquisa no PubChem.
2. O sistema consulta a fonte externa.
3. Os resultados são apresentados como candidatos.
4. O administrador analisa e, quando necessário, edita os dados.
5. O administrador aprova ou rejeita o candidato.
6. Quando aprovado, o produto é integrado no catálogo, evitando duplicações.

**Cenários alternativos:**

- Se o produto já existir no catálogo, o sistema evita a duplicação.
- Se os dados forem insuficientes ou rejeitados, não são integrados.
- Se a fonte estiver indisponível, é apresentada uma mensagem de erro.
- Os dados externos não são considerados automaticamente validados apenas por terem sido recebidos.

**Pós-condição:** O catálogo é atualizado apenas com os dados aprovados.

**Nota de implementação:** A importação de dados do PubChem está disponível. O NIST, a ECHA e o CAMEO são utilizados para consulta, não existindo importação automática dos respetivos dados para o catálogo.

## 5.5. Relação entre os casos de uso e os requisitos funcionais

| Caso de uso | Requisitos funcionais associados |
|---|---|
| UC01 — Registar conta | RF01 |
| UC02 — Iniciar sessão | RF01, RF03 |
| UC03 — Gerir perfil | RF02, RF20 |
| UC04 — Consultar catálogo | RF04, RF05 |
| UC05 — Consultar informação de segurança | RF05, RF11, RF14, RF19 |
| UC06 — Gerir listas pessoais | RF06, RF07 |
| UC07 — Consultar armazenamento | RF08, RF16 |
| UC08 — Gerir locais e armazenamento | RF09, RF10 |
| UC09 — Gerir fichas de segurança | RF12, RF13 |
| UC10 — Gerir incompatibilidades | RF13, RF14, RF15 |
| UC11 — Importar dados externos | RF17, RF18, RF19 |

## 5.6. Considerações finais

Os casos de uso permitem identificar as responsabilidades de cada tipo de utilizador e estabelecer os limites de acesso às diferentes funcionalidades.

A separação entre operações de consulta e operações administrativas é particularmente importante para garantir a segurança e a integridade dos dados.

Algumas funcionalidades previstas no modelo, nomeadamente os alertas automáticos de incompatibilidade e a gestão administrativa através de ecrãs próprios para FDS, incompatibilidades e candidatos PubChem, ainda não estão implementadas na versão atual.

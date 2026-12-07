# 05 — Casos de Uso

## 1. Introdução

Os casos de uso representam as principais interações entre os utilizadores e o sistema ChemSafe, permitindo identificar as funcionalidades disponibilizadas e as responsabilidades associadas a cada tipo de utilizador.

O sistema distingue dois atores principais: **Utilizador** e **Administrador**. O utilizador comum pode consultar o catálogo de produtos químicos, visualizar informação de segurança, gerir listas pessoais e consultar os registos de armazenamento. O administrador dispõe adicionalmente de permissões para gerir os produtos, os perigos, as fichas de segurança, os locais e os registos de armazenamento, bem como para importar e atualizar informação proveniente de fontes externas.

A informação disponibilizada no catálogo pode ter origem em fontes como PubChem, NIST e ECHA. No entanto, a consulta dessa informação pelos utilizadores comuns é feita através do próprio ChemSafe. A interação com essas fontes externas, nomeadamente a importação, validação e atualização dos dados, é da responsabilidade do administrador.

## 2. Identificação dos casos de uso

A tabela seguinte apresenta os principais casos de uso identificados para o ChemSafe.

| Código | Caso de uso | Ator(es) | Descrição |
|---|---|---|---|
| UC01 | Registar conta | Utilizador / Administrador | Permite criar uma conta no sistema. |
| UC02 | Gerir sessão | Utilizador / Administrador | Permite iniciar e terminar sessão. |
| UC03 | Gerir perfil pessoal | Utilizador / Administrador | Permite consultar e atualizar os dados do perfil. |
| UC04 | Consultar catálogo de produtos | Utilizador / Administrador | Permite pesquisar produtos químicos e consultar as respetivas propriedades e informação de segurança. |
| UC05 | Gerir listas pessoais | Utilizador / Administrador | Permite criar, consultar, alterar e eliminar listas pessoais de produtos. |
| UC06 | Consultar inventário e localização | Utilizador / Administrador | Permite consultar os produtos registados em armazenamento e a respetiva localização. |
| UC07 | Gerir registos de armazenamento | Administrador | Permite registar, atualizar e remover quantidades de produtos nos locais de armazenamento. |
| UC08 | Gerir contas e permissões | Administrador | Permite consultar contas e gerir os respetivos papéis no sistema. |
| UC09 | Gerir produtos químicos | Administrador | Permite criar, atualizar e desativar produtos químicos no catálogo. |
| UC10 | Gerir perigos e classificações GHS | Administrador | Permite associar, atualizar e remover classificações de perigo dos produtos. |
| UC11 | Gerir fichas de dados de segurança | Administrador | Permite registar, atualizar e remover fichas de dados de segurança (FDS). |
| UC12 | Gerir incompatibilidades | Administrador | Permite registar, consultar e remover incompatibilidades entre produtos químicos. |
| UC13 | Gerir locais de armazenamento | Administrador | Permite definir e gerir os locais e respetiva organização hierárquica. |
| UC14 | Gerir candidatos PubChem | Administrador | Permite consultar, validar, aceitar ou rejeitar produtos identificados através do PubChem. |
| UC15 | Gerir dados provenientes do NIST | Administrador | Permite importar e atualizar propriedades físico-químicas provenientes do NIST. |
| UC16 | Gerir dados regulamentares da ECHA | Administrador | Permite importar e atualizar informação regulamentar proveniente da ECHA. |
| UC17 | Gerir referências de armazenamento | Administrador | Permite gerir referências e recomendações associadas aos locais de armazenamento. |

## 3. Desenvolvimento dos casos de uso principais

Foram selecionados oito casos de uso para desenvolvimento mais detalhado. A seleção teve em consideração a importância de cada funcionalidade para os objetivos do ChemSafe, dando prioridade à consulta da informação química, à gestão do armazenamento, à prevenção de riscos e à integração de dados externos.

Os restantes casos de uso correspondem a funcionalidades complementares, como a autenticação, a gestão de perfis e a manutenção de contas, que podem ser compreendidas através da tabela de identificação.

### UC04 — Consultar catálogo de produtos

**Ator principal:** Utilizador / Administrador

**Objetivo:** Permitir a pesquisa e consulta dos produtos químicos existentes no catálogo do ChemSafe.

**Pré-condições:**
- O utilizador tem sessão iniciada.
- Existem produtos registados no catálogo.

**Fluxo principal:**
1. O utilizador acede ao catálogo de produtos químicos.
2. Introduz um termo de pesquisa ou seleciona um produto da lista.
3. O sistema apresenta os resultados correspondentes.
4. O utilizador seleciona um produto.
5. O sistema apresenta a respetiva informação, incluindo propriedades físico-químicas, classificações de perigo, fichas de segurança, incompatibilidades e informação regulamentar disponível.

**Pós-condições:**
- A informação do produto é apresentada ao utilizador.
- Não são efetuadas alterações aos registos do catálogo.

**Alternativa:** Se não existirem resultados para a pesquisa, o sistema informa o utilizador.

### UC05 — Gerir listas pessoais

**Ator principal:** Utilizador / Administrador

**Objetivo:** Permitir a organização pessoal dos produtos químicos através de listas.

**Pré-condições:**
- O utilizador tem sessão iniciada.

**Fluxo principal:**
1. O utilizador acede à área das suas listas.
2. Cria uma nova lista, indicando o respetivo nome e, opcionalmente, uma descrição e uma cor.
3. O sistema regista a lista associada à conta do utilizador.
4. O utilizador seleciona produtos do catálogo para adicionar à lista.
5. O sistema atualiza a lista e apresenta os produtos associados.

**Pós-condições:**
- A lista fica associada à conta que a criou.
- Os produtos adicionados ficam registados na respetiva lista.

**Alternativas:**
- O utilizador pode alterar ou eliminar uma lista.
- O utilizador pode remover produtos de uma lista.
- O sistema impede a criação de duas listas com o mesmo nome na mesma conta.

### UC07 — Gerir registos de armazenamento

**Ator principal:** Administrador

**Objetivo:** Permitir a gestão das quantidades de produtos químicos existentes nos diferentes locais de armazenamento.

**Pré-condições:**
- O administrador tem sessão iniciada.
- Existem produtos e locais de armazenamento registados.

**Fluxo principal:**
1. O administrador acede à gestão do armazenamento.
2. Seleciona o produto químico e o local onde se encontra.
3. Introduz a quantidade, a respetiva unidade e, se aplicável, a data de validade.
4. O sistema valida os dados introduzidos.
5. O sistema regista a associação entre o produto e o local.
6. O registo fica disponível para consulta.

**Pós-condições:**
- O registo de armazenamento fica guardado e associado ao produto e ao local selecionados.

**Alternativas:**
- O administrador pode atualizar ou remover um registo existente.
- A quantidade introduzida deve ser superior a zero.
- O sistema impede a criação de registos duplicados para o mesmo produto e local.

### UC09 — Gerir produtos químicos

**Ator principal:** Administrador

**Objetivo:** Permitir a manutenção do catálogo de produtos químicos.

**Pré-condições:**
- O administrador tem sessão iniciada.

**Fluxo principal:**
1. O administrador acede à gestão de produtos.
2. Seleciona a opção de criar ou atualizar um produto.
3. Introduz ou altera os dados disponíveis, como o nome, identificadores, fórmula química e propriedades físico-químicas.
4. O sistema valida os dados introduzidos.
5. O sistema guarda as alterações no catálogo.

**Pós-condições:**
- O produto fica registado ou atualizado no catálogo.

**Alternativas:**
- O administrador pode desativar um produto, em vez de o eliminar.
- O sistema rejeita identificadores duplicados, quando sujeitos a restrições de unicidade.
- A eliminação de produtos, quando permitida, tem de respeitar as relações e dependências existentes na base de dados.

### UC12 — Gerir incompatibilidades

**Ator principal:** Administrador

**Objetivo:** Permitir o registo e a manutenção das incompatibilidades químicas entre produtos, contribuindo para a prevenção de situações de risco.

**Pré-condições:**
- O administrador tem sessão iniciada.
- Os produtos envolvidos encontram-se registados no catálogo.

**Fluxo principal:**
1. O administrador acede à gestão de incompatibilidades.
2. Seleciona os dois produtos químicos envolvidos.
3. Introduz o motivo da incompatibilidade e a respetiva fonte de informação.
4. Indica, quando disponível, a data de validação.
5. O sistema valida os dados e verifica se a associação é válida.
6. O sistema regista a incompatibilidade.

**Pós-condições:**
- A incompatibilidade fica associada aos dois produtos.
- A informação pode ser utilizada pelo sistema para apresentar alertas relevantes aos utilizadores.

**Alternativas:**
- O administrador pode atualizar ou remover uma incompatibilidade.
- O sistema impede a associação de um produto consigo próprio.
- O sistema impede o registo duplicado da mesma associação, independentemente da ordem dos produtos.

### UC13 — Gerir locais de armazenamento

**Ator principal:** Administrador

**Objetivo:** Permitir a criação e manutenção dos locais onde os produtos químicos podem ser armazenados.

**Pré-condições:**
- O administrador tem sessão iniciada.

**Fluxo principal:**
1. O administrador acede à gestão dos locais de armazenamento.
2. Cria um novo local ou seleciona um local existente.
3. Introduz ou atualiza os dados, incluindo o nome, tipo, capacidade máxima, unidade de capacidade, limites de temperatura e descrição.
4. Se aplicável, associa o local a outro local, estabelecendo uma relação hierárquica.
5. O sistema valida os dados introduzidos.
6. O sistema guarda o local ou as alterações efetuadas.

**Pós-condições:**
- O local fica registado e disponível para associação a produtos.

**Alternativas:**
- O sistema rejeita limites de temperatura incoerentes.
- O sistema impede que um local seja associado a si próprio ou que sejam criados ciclos na hierarquia.
- A remoção de um local tem de respeitar os registos de armazenamento e as referências que lhe estejam associados.

### UC14 — Gerir candidatos PubChem

**Ator principal:** Administrador

**Objetivo:** Permitir a validação de informação sobre produtos químicos obtida através do PubChem antes da sua integração no catálogo.

**Pré-condições:**
- O administrador tem sessão iniciada.
- Existe informação obtida através da pesquisa ou importação de dados do PubChem.

**Fluxo principal:**
1. O administrador acede à área de candidatos PubChem.
2. Consulta os candidatos pendentes de validação.
3. Seleciona um candidato e analisa os dados disponíveis.
4. Decide aceitar ou rejeitar o candidato.
5. Se aceitar, o sistema cria o respetivo produto no catálogo e regista a ligação entre ambos.
6. Se rejeitar, o sistema guarda a decisão e, opcionalmente, o motivo da rejeição.

**Pós-condições:**
- O candidato fica com o estado de validação atualizado.
- Os candidatos aceites passam a estar representados no catálogo de produtos químicos.

**Alternativas:**
- O administrador pode consultar candidatos anteriormente analisados.
- O sistema impede a duplicação de candidatos com o mesmo identificador PubChem.

### UC15 — Gerir dados provenientes do NIST

**Ator principal:** Administrador

**Objetivo:** Permitir a integração e atualização de propriedades físico-químicas provenientes do NIST.

**Pré-condições:**
- O administrador tem sessão iniciada.
- O produto correspondente encontra-se registado no catálogo.

**Fluxo principal:**
1. O administrador acede à área de gestão de dados NIST.
2. Consulta ou importa os dados disponíveis para um produto.
3. O sistema processa a informação e associa-a ao respetivo produto.
4. O administrador verifica os dados importados.
5. O sistema guarda a informação e os respetivos elementos de referência, como a fonte e a data de consulta.

**Pós-condições:**
- Os dados provenientes do NIST ficam associados ao produto.
- A informação fica disponível para consulta na ficha do produto.

**Alternativa:** Caso não seja possível obter ou associar informação, o sistema informa o administrador e não cria uma associação inválida.

### UC16 — Gerir dados regulamentares da ECHA

**Ator principal:** Administrador

**Objetivo:** Permitir a integração e atualização de informação regulamentar proveniente da ECHA.

**Pré-condições:**
- O administrador tem sessão iniciada.
- O produto correspondente encontra-se registado no catálogo.

**Fluxo principal:**
1. O administrador acede à área de gestão de dados regulamentares.
2. Consulta ou importa a informação disponível na ECHA.
3. O sistema processa os dados e associa-os ao produto correspondente.
4. O administrador verifica a informação importada.
5. O sistema guarda os registos regulamentares e as respetivas fontes e datas de validação.

**Pós-condições:**
- A informação regulamentar fica associada ao produto.
- Os dados ficam disponíveis para consulta na ficha do produto.

**Alternativa:** Caso não seja possível identificar ou associar corretamente a substância, o sistema informa o administrador e não regista uma associação inválida.

## 4. Justificação da seleção

O desenvolvimento detalhado dos casos de uso foi limitado às funcionalidades consideradas mais representativas dos objetivos do ChemSafe, evitando descrições repetitivas de operações semelhantes.

A seleção procura abranger diferentes dimensões do sistema:

- **Consulta de informação química (UC04):** representa a principal interação do utilizador comum com o catálogo e reúne a informação proveniente das várias fontes integradas.
- **Organização pessoal (UC05):** demonstra a possibilidade de cada utilizador organizar os produtos de acordo com as suas necessidades.
- **Gestão do inventário (UC07 e UC13):** representa a componente operacional do sistema, permitindo organizar os locais e controlar os produtos armazenados.
- **Manutenção do catálogo (UC09):** assegura a gestão dos produtos químicos que constituem a base de informação do sistema.
- **Prevenção de riscos (UC12):** corresponde a uma das funcionalidades centrais do ChemSafe, permitindo identificar relações de incompatibilidade e apresentar alertas relevantes.
- **Integração de informação externa (UC14, UC15 e UC16):** demonstra como o sistema incorpora informação de fontes científicas e regulamentares, distinguindo a validação de candidatos PubChem da gestão de dados provenientes do NIST e da ECHA.

Os restantes casos de uso continuam identificados na tabela geral por serem necessários ao funcionamento do sistema, mas não justificam um desenvolvimento textual tão extenso, uma vez que correspondem a operações mais simples ou complementares.
# Casos de uso

Os casos de uso permitem representar as principais funcionalidades do ChemSafe e a forma como os diferentes intervenientes interagem com o sistema. A sua definição tem como objetivo identificar os objetivos operacionais disponíveis, os atores envolvidos e as respetivas fronteiras de autorização.

Para facilitar a interpretação, os casos de uso encontram-se organizados de acordo com as áreas funcionais da aplicação, distinguindo as operações disponíveis para todos os utilizadores autenticados daquelas que são exclusivas do administrador, conforme o modelo de controlo de acessos baseado em papéis (RBAC).

De uma forma geral, os utilizadores comuns têm acesso às funcionalidades de consulta da biblioteca química (propriedades, perigos GHS, Fichas de Dados de Segurança e incompatibilidades), à gestão das suas listas pessoais e ao registo operacional de inventário e localização de stock. Por sua vez, o administrador herda todas as capacidades do utilizador comum e assume a responsabilidade exclusiva pela atribuição de papéis e pela manutenção estrutural da biblioteca geral, garantindo o rigor científico e documental das substâncias, perigos, incompatibilidades e locais físicos de armazenamento.

A tabela e os diagramas apresentados procuram sintetizar estas interações, proporcionando uma visão clara das funcionalidades e dos limites de acesso de cada interveniente.



# Tabela com os diferentes casos de uso do sistema
| Código (ID) | Caso de uso (Use case) | Ator | Descrição |
|:---|:---|:---|:---|
|UC01|	Registar conta|	Utilizador/Administrador| Criação de conta e respectivo perfil inicial |
|UC02|	Gerir sessão|	Utilizador/Administrador| Iniciar e terminar sessão |
|UC03|	Gerir perfil pessoal	|Utilizador/Administrador|Consultar e atualizar dados do perfil (nome, avatar, idioma)|
|UC04|	Consultar biblioteca|	Utilizador / Administrador | Pesquisar/filtrar produtos e visualizar propriedades, perigos GHS, fichas de segurança e incompatibilidades registadas|
|UC05|	Gerir listas pessoais|	Utilizador / Administrador|	Criar, consultar, editar, eliminar listas e associar/remover produto.|
|UC06|	Consultar inventário e localização|	Utilizador / Administrador|	Consultar os produtos armazenados, as respetivas quantidades e os locais onde se encontram|
|UC07|	Gerir registos de armazenamento|	Utilizador / Administrador|	Registar, atualizar e remover entradas de stock nos locais físicos|
|UC08	|Gerir contas e papéis|	Administrador|	Consultar e gerir contas e atribuir ou alterar os respetivos papéis|
|UC09|	Gerir produtos químicos|	Administrador	|Criar, editar e remover substâncias químicas puras da biblioteca geral|
|UC10|	Gerir perigos e classificações GHS|	Administrador|	Gerir o catálogo de perigos (códigos H) e associá-los aos produtos|
|UC11|	Gerir fichas de segurança (FDS)|	Administrador	|Adicionar, atualizar e remover documentos FDS por produto, fornecedor e versão|
|UC12|	Gerir incompatibilidades e locais	|Administrador|	Registar, atualizar e remover incompatibilidades documentadas entre produtos químicos|
|UC13| Gerir locais de armazenamento | Administrador | Criar, editar e remover locais físicos, incluindo a respetiva hierarquia e capacidades |


# Desenvolvimento textual dos casos de uso mais relevantes
# Especificação dos Casos de Uso

## UC01 — Registar Conta

**Descrição:** Representa a funcionalidade que permite a criação de uma nova conta no sistema, incluindo a definição dos dados de acesso e a criação do respetivo perfil inicial.

**Ator(es):** Utilizador / Administrador.

**Pré-condições:**
- O utilizador não deve possuir uma conta previamente registada com o mesmo endereço de e-mail.
- O sistema deve encontrar-se disponível para receber novos registos.

**Fluxo Principal:**
1. O utilizador seleciona a opção de registo de conta.
2. O sistema apresenta o formulário de criação de conta.
3. O utilizador introduz os dados solicitados, nomeadamente nome, endereço de e-mail e palavra-passe.
4. O sistema valida os dados introduzidos, verificando, entre outros aspetos, se o endereço de e-mail já se encontra associado a outra conta.
5. O sistema cria a conta, atribuindo-lhe inicialmente o papel de utilizador comum.
6. O sistema cria o perfil pessoal inicial associado à nova conta.
7. O sistema confirma a conclusão do registo.

**Pós-condições:**
- A nova conta fica registada no sistema e associada a um perfil pessoal.
- O utilizador passa a poder iniciar sessão com as credenciais definidas.
- A conta fica inicialmente com o papel de utilizador comum.

---

## UC02 — Iniciar Sessão

**Descrição:** Representa a funcionalidade que permite aos utilizadores e administradores acederem ao sistema através das respetivas credenciais, bem como terminar uma sessão previamente iniciada.

**Ator(es):** Utilizador / Administrador.

**Pré-condições:**
- O ator deve possuir uma conta previamente registada e ativa.
- O sistema deve encontrar-se disponível.

**Fluxo Principal:**
1. O ator seleciona a opção de iniciar sessão.
2. O sistema apresenta o formulário de autenticação.
3. O ator introduz o endereço de e-mail e a palavra-passe.
4. O sistema verifica se as credenciais correspondem a uma conta existente e ativa.
5. O sistema autentica o ator e inicia a respetiva sessão.
6. O sistema disponibiliza as funcionalidades correspondentes ao papel atribuído à conta.
7. Quando pretender terminar a sessão, o ator seleciona a opção de terminar sessão.
8. O sistema encerra a sessão e redireciona o ator para a página inicial ou de autenticação.

**Pós-condições:**
- Após uma autenticação bem-sucedida, o ator fica com acesso às funcionalidades autorizadas para o seu papel.
- Após terminar sessão, o acesso às funcionalidades reservadas a utilizadores autenticados deixa de estar disponível até ser iniciada uma nova sessão.

---

## UC03 — Gerir Perfil Pessoal

**Descrição:** Representa a funcionalidade que permite aos utilizadores e administradores consultar e atualizar os dados do respetivo perfil pessoal, possibilitando a personalização da informação apresentada no sistema.

**Ator(es):** Utilizador / Administrador.

**Pré-condições:**
- O ator deve encontrar-se autenticado no sistema.
- Deve existir um perfil pessoal associado à respetiva conta.

**Fluxo Principal:**
1. O ator acede à área do seu perfil pessoal.
2. O sistema apresenta os dados atualmente associados ao perfil.
3. O ator consulta a informação existente e seleciona a opção de edição.
4. O ator altera os dados pretendidos, nomeadamente o nome apresentado, o avatar ou o idioma.
5. O sistema valida os dados introduzidos.
6. O sistema guarda as alterações efetuadas.
7. O sistema apresenta os dados atualizados e confirma a operação.

**Pós-condições:**
- O perfil pessoal fica atualizado com os novos dados introduzidos.
- As alterações passam a ser utilizadas pelo sistema nas respetivas áreas de apresentação e personalização.

---

## UC04 — Consultar Biblioteca

**Descrição:** Representa a funcionalidade que permite aos utilizadores e administradores consultar a biblioteca geral de produtos químicos, pesquisar e filtrar substâncias e aceder à respetiva informação técnica e de segurança.

**Ator(es):** Utilizador / Administrador.

**Pré-condições:**
- O ator deve encontrar-se autenticado no sistema.

**Fluxo Principal:**
1. O ator acede à área da biblioteca de produtos químicos.
2. O sistema apresenta os produtos disponíveis.
3. O ator introduz critérios de pesquisa ou seleciona filtros para localizar os produtos pretendidos.
4. O sistema processa os critérios introduzidos e apresenta os resultados correspondentes.
5. O ator seleciona um produto químico para consultar a respetiva informação.
6. O sistema apresenta os dados e propriedades do produto, incluindo a informação relativa aos perigos e classificações GHS.
7. O ator pode consultar as fichas de dados de segurança (FDS) associadas ao produto.

**Pós-condições:**
- O ator obtém acesso à informação disponível sobre o produto químico selecionado.
- Não são efetuadas alterações aos dados da biblioteca durante esta operação.
- Os alertas de incompatibilidade são apresentados sempre que existam regras aplicáveis ao produto consultado.

---

## UC05 — Gerir Listas Pessoais

**Descrição:** Representa a funcionalidade que permite aos utilizadores e administradores criar e gerir listas pessoais de produtos químicos, possibilitando a organização dos produtos de acordo com os critérios ou necessidades de cada utilizador.

**Ator(es):** Utilizador / Administrador.

**Pré-condições:**
- O ator deve encontrar-se autenticado no sistema.

**Fluxo Principal:**
1. O ator acede à área de listas pessoais.
2. O sistema apresenta as listas previamente criadas pelo ator.
3. O ator seleciona uma das operações disponíveis: criar, consultar, editar ou eliminar uma lista.
4. Caso pretenda criar uma lista, o ator introduz os dados necessários, como o respetivo nome.
5. Caso pretenda editar uma lista, o ator seleciona-a e altera os dados pretendidos.
6. O ator pode pesquisar e selecionar produtos químicos existentes na biblioteca para os associar à lista.
7. O ator pode também remover produtos previamente associados.
8. O sistema valida e guarda as alterações efetuadas.
9. O sistema apresenta a lista atualizada e confirma a operação.

**Pós-condições:**
- As listas pessoais ficam criadas ou atualizadas de acordo com as operações efetuadas.
- Os produtos associados ou removidos ficam refletidos na composição das respetivas listas.
- Cada lista permanece associada ao utilizador que a criou.

---

## UC06 — Consultar Inventário e Localização

**Descrição:** Representa a funcionalidade que permite aos utilizadores e administradores consultar o inventário de produtos químicos, visualizando as quantidades registadas e os respetivos locais de armazenamento.

**Ator(es):** Utilizador / Administrador.

**Pré-condições:**
- O ator deve encontrar-se autenticado no sistema.
- Devem existir registos de armazenamento previamente introduzidos.

**Fluxo Principal:**
1. O ator acede à área de consulta do inventário.
2. O sistema apresenta os produtos químicos com registos de armazenamento.
3. O ator seleciona um produto ou introduz critérios de pesquisa para localizar os registos pretendidos.
4. O sistema apresenta as quantidades registadas para o produto selecionado.
5. O sistema identifica os locais físicos onde o produto se encontra armazenado.
6. O ator consulta a distribuição das quantidades pelos diferentes locais.
7. O sistema apresenta o stock total do produto, considerando os respetivos registos de armazenamento.

**Pós-condições:**
- O ator obtém uma visão atualizada do inventário e da localização dos produtos consultados.
- Não são efetuadas alterações aos registos de armazenamento durante esta operação.
- Eventuais incompatibilidades relevantes podem ser apresentadas sob a forma de alertas, sem impedir a consulta.

---

## UC07 — Gerir Registos de Armazenamento

**Descrição:** Representa a funcionalidade reservada ao administrador que permite gerir os registos de armazenamento dos produtos químicos, através da introdução, atualização ou remoção de entradas de stock associadas aos respetivos locais físicos.

**Ator(es):** Administrador.

**Pré-condições:**
- O ator deve encontrar-se autenticado no sistema.
- O produto químico a registar deve existir na biblioteca.
- O local de armazenamento pretendido deve estar previamente definido no sistema.

**Fluxo Principal:**
1. O ator acede à área de gestão dos registos de armazenamento.
2. O sistema apresenta os registos existentes.
3. O ator seleciona a operação pretendida: registar, atualizar ou remover uma entrada de armazenamento.
4. Caso pretenda registar uma nova entrada, o ator seleciona o produto químico e o local de armazenamento correspondente.
5. O ator introduz os dados relativos ao armazenamento, nomeadamente a quantidade, a unidade e, quando aplicável, as datas de registo e validade.
6. Caso pretenda atualizar uma entrada, o ator seleciona o registo correspondente e altera os dados necessários.
7. Caso pretenda remover uma entrada, o ator seleciona o registo a eliminar e confirma a operação.
8. O sistema verifica a validade dos dados introduzidos e, quando aplicável, consulta as regras de incompatibilidade existentes.
9. Se forem identificadas incompatibilidades relevantes, o sistema apresenta um alerta ao ator, sem impedir a conclusão da operação.
10. O sistema guarda as alterações efetuadas e confirma a operação.

**Pós-condições:**
- Os registos de armazenamento ficam criados, atualizados ou removidos de acordo com a operação realizada.
- O inventário passa a refletir as alterações efetuadas.
- Quando aplicável, os alertas de incompatibilidade são apresentados ao ator, mantendo-se a possibilidade de concluir o registo de armazenamento.

---

## UC08 — Gerir Contas e Papéis

**Descrição:** Representa a funcionalidade reservada ao administrador que permite gerir as contas existentes no sistema e controlar os respetivos papéis, assegurando a atribuição adequada dos níveis de acesso.

**Ator(es):** Administrador.

**Pré-condições:**
- O administrador deve encontrar-se autenticado no sistema.
- Devem existir contas registadas para consulta ou gestão.

**Fluxo Principal:**
1. O administrador acede à área de gestão de contas.
2. O sistema apresenta a lista de contas registadas.
3. O administrador seleciona uma conta para consultar os respetivos dados e estado.
4. O administrador seleciona a operação pretendida, podendo gerir a conta ou alterar o papel associado.
5. Caso pretenda alterar o papel, o administrador seleciona o novo nível de acesso, entre utilizador e administrador.
6. O sistema verifica a validade da operação e atualiza as permissões associadas à conta.
7. Caso pretenda gerir uma conta, o administrador efetua a operação disponibilizada pelo sistema, de acordo com as permissões definidas.
8. O sistema guarda as alterações e apresenta uma confirmação da operação.

**Pós-condições:**
- As contas ficam atualizadas de acordo com as operações efetuadas.
- Os papéis e permissões das contas refletem as alterações realizadas pelo administrador.
- O sistema mantém a distinção entre utilizadores comuns e administradores.

---

## UC09 — Gerir Produtos Químicos

**Descrição:** Representa a funcionalidade reservada ao administrador que permite gerir os produtos químicos existentes na biblioteca geral, assegurando a criação, atualização e remoção dos respetivos registos.

**Ator(es):** Administrador.

**Pré-condições:**
- O administrador deve encontrar-se autenticado no sistema.
- Para operações de edição ou remoção, o produto químico pretendido deve existir na biblioteca.

**Fluxo Principal:**
1. O administrador acede à área de gestão de produtos químicos.
2. O sistema apresenta os produtos químicos atualmente registados.
3. O administrador seleciona a operação pretendida: criar, editar ou remover um produto.
4. Caso pretenda criar um produto, o administrador introduz a informação necessária, incluindo os dados de identificação e as respetivas propriedades.
5. Caso pretenda editar um produto, o administrador seleciona o registo correspondente e atualiza os dados pretendidos.
6. Caso pretenda remover um produto, o administrador seleciona o registo a eliminar e confirma a operação.
7. O sistema valida os dados introduzidos e verifica a existência de eventuais dependências associadas ao produto.
8. O sistema guarda as alterações ou procede à remoção do registo, quando esta for permitida.
9. O sistema confirma a conclusão da operação.

**Pós-condições:**
- A biblioteca geral fica atualizada de acordo com a operação efetuada.
- Os produtos criados ou editados passam a disponibilizar a respetiva informação aos utilizadores do sistema.
- A remoção de produtos respeita as dependências existentes com outros registos do sistema.

---

## UC10 — Gerir Perigos e Classificações GHS

**Descrição:** Representa a funcionalidade reservada ao administrador que permite gerir o catálogo de perigos e classificações GHS, bem como estabelecer as respetivas associações aos produtos químicos existentes na biblioteca.

**Ator(es):** Administrador.

**Pré-condições:**
- O administrador deve encontrar-se autenticado no sistema.
- Para associar perigos a produtos, os respetivos produtos químicos devem existir na biblioteca.

**Fluxo Principal:**
1. O administrador acede à área de gestão de perigos e classificações GHS.
2. O sistema apresenta o catálogo de perigos atualmente registado.
3. O administrador seleciona a operação pretendida, podendo criar, editar ou remover um perigo.
4. Caso pretenda criar um novo perigo, o administrador introduz os dados necessários, incluindo o respetivo código H e descrição.
5. Caso pretenda editar ou remover um perigo, o administrador seleciona o registo correspondente e efetua a operação pretendida.
6. O administrador pode selecionar um produto químico e associar-lhe um ou mais perigos existentes no catálogo.
7. O sistema valida os dados e as associações efetuadas.
8. O sistema guarda as alterações e atualiza a informação relativa aos perigos associados aos produtos.
9. O sistema confirma a conclusão da operação.

**Pós-condições:**
- O catálogo de perigos e classificações GHS fica atualizado.
- Os produtos químicos passam a apresentar as associações aos perigos definidos pelo administrador.
- A informação atualizada fica disponível para consulta na biblioteca.

---

## UC11 — Gerir Fichas de Segurança (FDS)

**Descrição:** Representa a funcionalidade reservada ao administrador que permite gerir as fichas de dados de segurança associadas aos produtos químicos, assegurando a disponibilização de documentos identificados pelo respetivo produto, fornecedor e versão.

**Ator(es):** Administrador.

**Pré-condições:**
- O administrador deve encontrar-se autenticado no sistema.
- O produto químico ao qual se pretende associar uma FDS deve existir na biblioteca.

**Fluxo Principal:**
1. O administrador acede à área de gestão de fichas de dados de segurança.
2. O sistema apresenta as FDS atualmente registadas.
3. O administrador seleciona o produto químico ao qual pretende associar uma ficha.
4. O administrador seleciona a operação pretendida: adicionar, atualizar ou remover uma FDS.
5. Caso pretenda adicionar uma FDS, o administrador introduz os dados de identificação do documento, incluindo o fornecedor, a versão e o respetivo ficheiro.
6. Caso pretenda atualizar uma FDS, o administrador seleciona o documento existente e atualiza a informação ou substitui o ficheiro correspondente.
7. Caso pretenda remover uma FDS, o administrador seleciona o documento a eliminar e confirma a operação.
8. O sistema valida os dados introduzidos e associa o documento ao produto químico correspondente.
9. O sistema guarda as alterações e confirma a conclusão da operação.

**Pós-condições:**
- As FDS ficam registadas e associadas aos respetivos produtos químicos.
- A informação relativa ao fornecedor e à versão de cada documento fica disponível no sistema.
- Os utilizadores e administradores podem consultar as FDS disponíveis através da biblioteca.

---

### UC12 — Gerir Incompatibilidades

Representa a funcionalidade crítica de prevenção de riscos químicos, permitindo registar e validar incompatibilidades entre substâncias químicas distintas, de modo a que o sistema possa emitir alertas automáticos sempre que sejam identificadas situações de armazenamento potencialmente perigosas.

**Ator(es):** Administrador.

**Pré-condições:** Administrador autenticado; existência prévia de dois produtos químicos distintos (produto_A_ID ≠ produto_B_ID).

**Fluxo Principal:**
1. O administrador seleciona dois produtos químicos distintos.
2. Introduz o motivo da incompatibilidade e a respetiva fonte documental.
3. Indica a data de validação, quando aplicável.
4. O sistema verifica se os produtos são distintos e se o par ainda não se encontra registado.
5. O sistema normaliza o par de identificadores, evitando registos duplicados invertidos.
6. O sistema guarda a incompatibilidade e a respetiva informação de validação.

1. O administrador seleciona dois produtos químicos distintos.
2. Descreve o motivo técnico da incompatibilidade e anexa a referência documental que sustenta o risco.
3. Regista a data de validação da incompatibilidade.
4. O sistema normaliza o par de identificadores para evitar registos duplicados invertidos.
5. O sistema guarda a incompatibilidade e associa-lhe o estado de validação correspondente.

**Pós-condições:** A incompatibilidade fica registada, acompanhada do motivo e da fonte documental, bem como da data de validação, quando aplicável. A informação fica disponível para consulta e pode originar alertas informativos nas situações de armazenamento correspondentes.

----

## UC13 — Gerir Locais de Armazenamento

**Descrição:** Representa a funcionalidade reservada ao administrador que permite configurar e gerir a estrutura dos locais físicos de armazenamento, incluindo a respetiva hierarquia e capacidades, de modo a representar a organização dos espaços existentes.

**Ator(es):** Administrador.

**Pré-condições:**
- O administrador deve encontrar-se autenticado no sistema.
- O sistema deve permitir a gestão dos locais de armazenamento.

**Fluxo Principal:**
1. O administrador acede à área de gestão dos locais de armazenamento.
2. O sistema apresenta a estrutura hierárquica dos locais atualmente registados.
3. O administrador seleciona a operação pretendida, podendo criar, editar ou remover um local.
4. Caso pretenda criar um local, o administrador introduz os respetivos dados de identificação e, quando aplicável, seleciona o local superior ao qual este ficará associado.
5. O administrador define ou atualiza a capacidade do local, de acordo com os parâmetros suportados pelo sistema.
6. Caso pretenda editar um local, o administrador seleciona o registo correspondente e altera os dados pretendidos.
7. Caso pretenda remover um local, o administrador seleciona o registo a eliminar e confirma a operação.
8. O sistema verifica a validade da estrutura hierárquica e a existência de eventuais registos de armazenamento associados ao local.
9. O sistema guarda as alterações ou procede à remoção do local, quando esta for permitida.
10. O sistema apresenta a estrutura atualizada e confirma a operação.

**Pós-condições:**
- A estrutura hierárquica dos locais de armazenamento fica atualizada.
- As capacidades definidas ficam associadas aos respetivos locais.
- Os locais atualizados ficam disponíveis para utilização nos registos de armazenamento.
- A remoção de locais respeita as dependências existentes com outros registos do sistema.















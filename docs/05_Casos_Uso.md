# Casos de Uso do ChemSafe

## 1. Introdução

Os casos de uso descrevem as principais interações entre os utilizadores e o ChemSafe.

A aplicação distingue dois atores principais: o utilizador comum e o administrador. O administrador possui as funcionalidades de consulta do utilizador comum e pode executar operações adicionais de gestão.

## 2. Atores

### Utilizador comum

Pode:
- Registar-se e iniciar sessão;
- Consultar o catálogo;
- Consultar os detalhes dos produtos;
- Consultar perigos, FDS e incompatibilidades;
- Consultar locais e armazenamento;
- Criar e gerir listas pessoais;
- Consultar e atualizar o seu perfil.

### Administrador

Pode realizar todas as operações do utilizador comum e, adicionalmente:
- Gerir locais de armazenamento;
- Gerir registos de armazenamento;
- Gerir FDS;
- Gerir incompatibilidades;
- Analisar e decidir sobre candidatos PubChem;
- Executar operações administrativas de importação.

## 3. Identificação dos casos de uso

| Código | Caso de uso | Ator principal |
|---|---|---|
| UC01 | Registar conta | Utilizador |
| UC02 | Iniciar sessão | Utilizador |
| UC03 | Consultar e atualizar perfil | Utilizador |
| UC04 | Consultar catálogo de produtos | Utilizador |
| UC05 | Consultar detalhe de produto | Utilizador |
| UC06 | Gerir listas pessoais | Utilizador |
| UC07 | Consultar armazenamento | Utilizador |
| UC08 | Consultar perigos, FDS e incompatibilidades | Utilizador |
| UC09 | Gerir locais de armazenamento | Administrador |
| UC10 | Gerir registos de armazenamento | Administrador |
| UC11 | Gerir Fichas de Segurança | Administrador |
| UC12 | Gerir incompatibilidades | Administrador |
| UC13 | Pesquisar e analisar candidatos PubChem | Administrador |
| UC14 | Consultar fontes externas | Utilizador / Administrador |

## 4. Descrição dos principais casos de uso

### UC01 — Registar conta

**Ator:** Utilizador.

**Objetivo:** Criar uma conta para aceder ao ChemSafe.

**Cenário principal:**
1. O utilizador abre o ecrã de registo.
2. Introduz os dados solicitados.
3. O sistema valida os dados.
4. A palavra-passe é protegida através de hash.
5. A conta e o respetivo perfil são criados.
6. O sistema confirma o registo.

**Alternativas:**
- Se o email já estiver registado, o sistema informa o utilizador.
- Se existirem dados inválidos ou em falta, o registo não é concluído.

### UC02 — Iniciar sessão

**Ator:** Utilizador.

**Objetivo:** Autenticar-se na aplicação.

**Cenário principal:**
1. O utilizador introduz o email e a palavra-passe.
2. O sistema verifica as credenciais.
3. Se forem válidas, é emitido um token JWT.
4. A aplicação apresenta as funcionalidades correspondentes ao papel da conta.

**Alternativas:**
- Se as credenciais estiverem incorretas, o acesso é recusado.
- Se a conta não existir, o sistema apresenta uma mensagem adequada.

### UC03 — Consultar e atualizar perfil

**Ator:** Utilizador.

**Objetivo:** Consultar ou alterar as informações do próprio perfil.

**Cenário principal:**
1. O utilizador abre a área de perfil.
2. O sistema apresenta os dados associados à conta.
3. O utilizador altera os campos disponíveis.
4. O sistema valida e guarda as alterações.

**Alternativas:**
- Se os dados forem inválidos, as alterações não são guardadas.
- O utilizador não pode alterar o perfil de outra conta.

### UC04 — Consultar catálogo de produtos

**Ator:** Utilizador.

**Objetivo:** Pesquisar e consultar substâncias químicas.

**Cenário principal:**
1. O utilizador abre o catálogo.
2. O sistema apresenta os produtos disponíveis.
3. O utilizador pesquisa ou seleciona um produto.
4. O sistema apresenta os resultados correspondentes.

**Alternativas:**
- Se não existirem resultados, o sistema informa o utilizador.
- Se ocorrer um erro de comunicação, é apresentada uma mensagem de erro.

### UC05 — Consultar detalhe de produto

**Ator:** Utilizador.

**Objetivo:** Consultar a informação completa disponível sobre uma substância.

**Cenário principal:**
1. O utilizador seleciona um produto.
2. O sistema consulta os dados associados.
3. São apresentados os dados de identificação e propriedades.
4. O utilizador pode consultar os perigos, FDS e incompatibilidades registados.

**Alternativas:**
- Se não existir informação para uma secção, o sistema indica que não existem registos disponíveis.
- A ausência de informação não deve ser interpretada como ausência de perigo.

### UC06 — Gerir listas pessoais

**Ator:** Utilizador.

**Objetivo:** Organizar produtos em listas próprias.

**Cenário principal:**
1. O utilizador abre a área de listas.
2. Cria uma lista ou seleciona uma existente.
3. Pode alterar o nome, descrição e cor.
4. Adiciona ou remove produtos.
5. O sistema guarda as alterações.

**Alternativas:**
- Se a lista não pertencer ao utilizador, a operação é recusada.
- Se o produto já estiver na lista, a associação duplicada é evitada.
- O utilizador pode eliminar uma lista própria.

### UC07 — Consultar armazenamento

**Ator:** Utilizador.

**Objetivo:** Consultar os locais e os produtos armazenados.

**Cenário principal:**
1. O utilizador abre a área de armazenamento.
2. O sistema apresenta os locais disponíveis.
3. O utilizador seleciona um local ou produto.
4. O sistema apresenta os registos de armazenamento existentes.

**Alternativas:**
- Se não existirem registos, o sistema informa o utilizador.
- O utilizador comum não pode criar, editar ou eliminar registos.

### UC08 — Consultar perigos, FDS e incompatibilidades

**Ator:** Utilizador.

**Objetivo:** Consultar a informação de segurança associada a um produto.

**Cenário principal:**
1. O utilizador abre o detalhe de um produto.
2. Seleciona a secção de perigos, FDS ou incompatibilidades.
3. O sistema apresenta os registos existentes e as fontes disponíveis.
4. O utilizador pode abrir um documento PDF quando este existe.

**Alternativas:**
- Se não existir informação, o sistema indica a ausência de registos.
- Se um documento não estiver disponível, o sistema não apresenta um link funcional para o mesmo.

### UC09 — Gerir locais de armazenamento

**Ator:** Administrador.

**Objetivo:** Criar e manter os locais físicos de armazenamento.

**Cenário principal:**
1. O administrador abre a área de armazenamento.
2. Seleciona a gestão de locais.
3. Cria ou seleciona um local.
4. Introduz ou altera os dados.
5. O sistema valida e guarda as alterações.

**Alternativas:**
- Se o local tiver dependências que impeçam a eliminação, a operação é recusada ou condicionada.
- Um utilizador comum não pode executar estas operações.

### UC10 — Gerir registos de armazenamento

**Ator:** Administrador.

**Objetivo:** Manter o inventário de produtos e respetivas localizações.

**Cenário principal:**
1. O administrador abre a área de armazenamento.
2. Seleciona um produto e um local.
3. Introduz a quantidade e unidade.
4. O sistema valida os dados.
5. O registo é guardado.

**Alternativas:**
- Se o produto ou local não existir, a operação é recusada.
- Se a quantidade for inválida, o sistema apresenta um erro.
- O administrador pode editar ou eliminar registos existentes.

### UC11 — Gerir Fichas de Segurança

**Ator:** Administrador.

**Objetivo:** Manter os registos de FDS associados aos produtos.

**Cenário principal:**
1. O administrador seleciona um produto.
2. Cria ou edita uma FDS.
3. Introduz os dados documentais e a aplicabilidade.
4. O sistema valida os dados.
5. O registo fica associado ao produto.
6. O administrador pode atualizar o estado de validação.

**Alternativas:**
- Se o documento não existir, o registo não deve apresentar um PDF inexistente.
- Se o âmbito de aplicação não for conhecido, deve ser identificado como não determinado.

### UC12 — Gerir incompatibilidades

**Ator:** Administrador.

**Objetivo:** Registar e validar relações de incompatibilidade entre produtos.

**Cenário principal:**
1. O administrador seleciona os dois produtos.
2. Introduz a classificação, motivo e fonte.
3. Identifica o âmbito dos produtos, quando aplicável.
4. O sistema valida o par.
5. O registo é guardado.
6. O administrador pode alterar o estado de validação.

**Alternativas:**
- O mesmo produto não pode formar uma incompatibilidade consigo próprio.
- O mesmo par não deve ser duplicado por inversão da ordem.
- A falta de informação não deve ser convertida automaticamente em compatibilidade.

### UC13 — Pesquisar e analisar candidatos PubChem

**Ator:** Administrador.

**Objetivo:** Analisar substâncias encontradas no PubChem antes de as adicionar ao catálogo.

**Cenário principal:**
1. O administrador pesquisa uma substância.
2. O sistema consulta o PubChem.
3. Os dados encontrados são apresentados.
4. O candidato pode ser guardado para análise.
5. O administrador consulta os candidatos pendentes.
6. Revê os dados e decide aprovar ou rejeitar.
7. Se aprovado, o produto é integrado no catálogo.

**Alternativas:**
- Se a substância já existir no catálogo, o sistema deve evitar a duplicação.
- Se os dados forem insuficientes, o administrador pode não aprovar o candidato.
- Um candidato rejeitado não deve ser integrado no catálogo.

### UC14 — Consultar fontes externas

**Ator:** Utilizador ou administrador, conforme a funcionalidade.

**Objetivo:** Consultar informação disponibilizada por fontes externas.

**Cenário principal:**
1. O utilizador ou administrador abre a funcionalidade correspondente.
2. Introduz os critérios de pesquisa.
3. O sistema consulta a fonte disponível.
4. Os resultados são apresentados.
5. Quando aplicável, a informação pode ser associada a um produto ou analisada para importação.

**Alternativas:**
- Se a fonte externa estiver indisponível, o sistema apresenta uma mensagem.
- Os resultados externos não devem ser tratados como dados validados apenas por terem sido recebidos.

## 5. Considerações finais

Os casos de uso representam as principais operações disponíveis no ChemSafe.

As operações administrativas são protegidas no backend, enquanto as operações de consulta são disponibilizadas aos utilizadores autenticados.

Os diagramas UML devem ser atualizados para acompanhar esta lista, evitando representar funcionalidades que já não existem ou que ainda não estão implementadas.
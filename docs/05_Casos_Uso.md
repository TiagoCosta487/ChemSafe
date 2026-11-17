# Casos de uso

Os casos de uso permitem representar as principais funcionalidades do ChemSafe e a forma como os diferentes intervenientes interagem com o sistema. A sua definição tem como objetivo identificar os objetivos operacionais disponíveis, os atores envolvidos e as respetivas fronteiras de autorização.

Para facilitar a interpretação, os casos de uso encontram-se organizados de acordo com as áreas funcionais da aplicação, distinguindo as operações disponíveis para todos os utilizadores autenticados daquelas que são exclusivas do administrador, conforme o modelo de controlo de acessos baseado em papéis (RBAC).

De uma forma geral, os utilizadores comuns têm acesso às funcionalidades de consulta da biblioteca química (propriedades, perigos GHS, Fichas de Dados de Segurança e incompatibilidades), à gestão das suas listas pessoais e ao registo operacional de inventário e localização de stock. Por sua vez, o administrador herda todas as capacidades do utilizador comum e assume a responsabilidade exclusiva pela atribuição de papéis e pela manutenção estrutural da biblioteca geral, garantindo o rigor científico e documental das substâncias, perigos, incompatibilidades e locais físicos de armazenamento.

A tabela e os diagramas apresentados procuram sintetizar estas interações, proporcionando uma visão clara das funcionalidades e dos limites de acesso de cada interveniente.



# Tabela com os diferentes casos de uso do sistema
| Código (ID) | Caso de uso (Use case) | Ator | Descrição |
|:---|:---|:---|:---|
|UC01|	Registar conta|	Utilizador/Administrador| Criação de conta e respectivo perfil inicial |
|UC02|	Iniciar sessão|	Utilizador/Administrador| Iniciar e terminar sessão |
|UC03|	Gerir perfil pessoal	|Utilizador/Administrador|Consultar e atualizar dados do perfil (nome, avatar, idioma)|
|UC04|	Consultar biblioteca|	Utilizador / Administrador | Pesquisar/filtrar produtos e visualizar propriedades, perigos GHS, fichas de segurança e incompatibilidades|
|UC05|	Gerir listas pessoais|	Utilizador / Administrador|	Criar, consultar, editar, eliminar listas e associar/remover produto.|
|UC06|	Consultar inventário e localização|	Utilizador / Administrador|	Visualizar stock total, quantidades e locais onde cada produto está armazenado|
|UC07|	Gerir registos de armazenamento|	Utilizador / Administrador|	Registar, atualizar e remover entradas de stock nos locais físicos|
|UC08	|Gerir contas e papéis|	Administrador|	Atribuir papéis (utilizador/administrador) e gerir contas do sistema|
|UC09|	Gerir produtos químicos|	Administrador	|Criar, editar e remover substâncias puras da biblioteca geral|
|UC10|	Gerir perigos e classificações GHS|	Administrador|	Gerir o catálogo de perigos (códigos H) e associá-los aos produtos|
|UC11|	Gerir fichas de segurança (FDS)|	Administrador	|Adicionar, atualizar e remover documentos FDS por produto, fornecedor e versão|
|UC12|	Gerir incompatibilidades e locais	|Administrador|	Validar pares químicos incompatíveis|
|UC13| Gerir locais de armazenamento | Administrador | Configurar a hierarquia/capacidades de locais |


# Desenvolvimento textual dos casos de uso mais relevantes
**UC04 — Consultar Biblioteca Química**
Este caso de uso constitui o núcleo informativo da aplicação, permitindo a qualquer utilizador autenticado aceder ao conhecimento técnico e regulamentar consolidado na plataforma sobre substâncias químicas puras.Ator(es): Utilizador Comum e Administrador.Pré-condições: O utilizador encontra-se autenticado no sistema e existe pelo menos um produto registado.Fluxo Principal: O utilizador pesquisa ou filtra substâncias por nome comum, nomenclatura IUPAC, fórmula química ou número CAS. Ao selecionar um composto, o sistema apresenta as suas propriedades físico-químicas (massa molar, massa volúmica, estado físico), as classificações de perigo GHS/CLP associadas (códigos H e pictogramas), as Fichas de Dados de Segurança disponíveis e a lista de substâncias incompatíveis.Pós-condições: A informação técnica é apresentada sem provocar alterações nos dados armazenados.UC07 — Gerir Registos de ArmazenamentoPermite o controlo operacional do inventário físico, ligando as substâncias químicas catalogadas aos respetivos espaços físicos onde se encontram guardadas.Ator(es): Utilizador Comum e Administrador.
- Pré-condições: O utilizador está autenticado; o produto químico e o local de armazenamento existem previamente no sistema.
- Fluxo Principal: O utilizador seleciona a substância e o local de destino, introduzindo a quantidade armazenada ($\ge 0$), a unidade de medida, a data de registo e, opcionalmente, a data de validade do lote. O sistema permite também atualizar quantidades existentes após consumo ou remover registos esgotados.Pós-condições: O inventário partilhado e a localização do produto são atualizados na base de dados em tempo real.

**UC09 — Gerir Produtos Químicos**
Garante a curadoria científica da biblioteca geral, assegurando que apenas substâncias puras com composição química fixa e bem definida integram o catálogo do sistema.Ator(es): Administrador.Pré-condições: O utilizador possui privilégios de administrador e encontra-se autenticado.Fluxo Principal: O administrador regista uma nova substância pura introduzindo os dados obrigatórios (nome comum, fórmula molecular, massa molar e estado físico à temperatura ambiente) e identificadores únicos opcionais (número CAS e identificador PubChem), podendo ainda editar ou remover registos existentes.
- Pós-condições: O produto químico fica registado com identificador único (produto_ID) e disponível para associação a perigos, fichas de segurança, locais e regras de incompatibilidade.

**UC10 — Gerir Perigos e Classificações GHS**
Assegura a conformidade regulamentar (GHS/CLP) da plataforma, estruturando tanto o catálogo padrão de frases de perigo como a sua atribuição rigorosa a cada substância.Ator(es): Administrador.Pré-condições: O utilizador é administrador autenticado; para associações, o produto químico e o perigo devem existir no sistema.Fluxo Principal: O administrador alimenta o catálogo de perigos definindo o código H oficial único, classe, categoria, palavra-sinal e pictograma GHS. De seguida, associa os perigos aplicáveis a cada substância química, registando obrigatoriamente a fonte documental e a data de validação da classificação.
- Pós-condições: O catálogo de perigos e as ligações na entidade associativa (ProdutoPerigo) ficam atualizados e visíveis para consulta geral.

**UC12 — Gerir Incompatibilidades**
Representa a funcionalidade crítica de prevenção de riscos químicos, impedindo o armazenamento conjunto de substâncias reativas ou perigosas entre si.Ator(es): Administrador.Pré-condições: Administrador autenticado; existência prévia de dois produtos químicos distintos (produto_A_ID ≠ produto_B_ID).Fluxo Principal: O administrador seleciona dois produtos distintos, descreve o motivo técnico da incompatibilidade e anexa a referência documental que sustenta o risco, bem como a data de validação. O sistema normaliza o par de identificadores para evitar registos duplicados invertidos.
- Pós-condições: A regra de incompatibilidade fica registada e validada, passando a gerar alertas automáticos nas consultas da biblioteca e na gestão de armazenamento.

**UC13 — Gerir Locais de Armazenamento**
Permite modelar digitalmente a infraestrutura física da organização, respeitando a hierarquia espacial e as condições ambientais exigidas para cada tipo de substância.Ator(es): Administrador.Pré-condições: Administrador autenticado; caso seja indicado um local superior (local_pai_ID), este deve existir e ser distinto do próprio local.Fluxo Principal: O administrador cria ou edita espaços físicos (armazéns, salas, armários de segurança, hottes), definindo o nome, tipo de local, capacidade máxima, intervalo de temperatura recomendada ($T_{min}$ e $T_{max}$) e a eventual dependência hierárquica face a um espaço maior.
- Pós-condições: O local fica integrado na árvore hierárquica de espaços físicos e disponível para receber registos de armazenamento.











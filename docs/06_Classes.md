# Introdução às classes do ChemSafe 

As classes representam a estrutura dos principais elementos que constituem o sistema ChemSafe, definindo os seus atributos e as operações que podem realizar. Cada classe agrupa informação e comportamentos relacionados com uma determinada funcionalidade do sistema, permitindo organizar a sua estrutura de forma modular.

Para cada classe são identificados os respetivos atributos, métodos e relações com as restantes classes, incluindo as multiplicidades aplicáveis. Esta representação permite estabelecer uma ligação entre os requisitos funcionais do ChemSafe, a sua estrutura lógica e a futura implementação do sistema.
- Atributos: aquilo que o objeto tem ou conhece.
- Métodos: aquilo que o objeto pode fazer.

Multiplicidade é a designação utilizada habitualmente nos diagramas de classes UML para indicar quantas instâncias de uma classe podem estar associadas a uma instância de outra classe. Esta SOMENTE se aplica a relações entre classes.

Os valores mais comuns são:
|Multiplicidade|	Significado|
|:---|:---|
|1|	Exatamente uma instância.|
|0..1|	Nenhuma ou uma instância.
|0..*|	Nenhuma ou várias instâncias.|
|1..*|	Uma ou várias instâncias.|
|2..5|	Entre duas e cinco instâncias.|


# Tabela geral das classes
|Código (ID)|	Classe	|Descrição|
|:---|:---|:---|
|CL01|	Conta|	Representa uma conta de acesso ao ChemSafe, incluindo os dados de autenticação e o papel atribuído|
|CL02|	Perfil|	Armazena as informações pessoais e as preferências associadas a uma conta|
|CL03|	ProdutoQuimico|	Representa uma substância química presente na biblioteca geral do sistema|
|CL04| Lista|	Representa uma lista pessoal criada por uma conta de utilizador|
|CL05|	ListaProduto|	Representa a associação entre um produto químico e uma lista pessoal|
|CL06|	Perigo|	Representa uma classificação de perigo, incluindo os respetivos códigos e elementos GHS|
|CL07|	ProdutoPerigo|	Regista a associação entre produtos químicos e classificações de perigo|
|CL08|	LocalArmazenamento|	Representa um local físico destinado ao armazenamento de produtos químicos|
|CL09|	Armazenamento|	Representa um registo da presença de determinado produto químico num local físico|
|CL10|	FichaSeguranca	|Representa uma Ficha de Dados de Segurança (FDS) associada a um produto químico|
|CL11|	Incompatibilidade	|Representa uma relação de incompatibilidade entre dois produtos químicos|



## 1. Conta
Representa uma conta de acesso ao ChemSafe, incluindo os dados de autenticação e o papel atribuído ao utilizador.

| Atributo / Método / Relação | Tipo | Descrição | Multiplicidade |
|---|---|---|---|
| `conta_ID` (atributo) | Integer (PK) | Identificador único da conta | — |
| `email` (atributo) | String (UNIQUE, NOT NULL) | Endereço de correio eletrónico do utilizador | — |
| `password_hash` (atributo) | String | Hash da palavra-passe. | — |
| `papel` (atributo) | Enum | Define se a conta pertence a um utilizador comum ou administrador. | — |
| `data_criacao` (atributo) | DateTime | Data de criação da conta. | — |
| `registarConta()` (método) | Boolean | Cria uma nova conta no sistema. | — |
| `iniciarSessao()` (método) | Boolean | Valida as credenciais e permite o acesso ao sistema. | — |
| `terminarSessao()` (método) | Void | Termina a sessão atual. | — |
| `atualizarDados()` (método) | Boolean | Atualiza os dados associados à conta. | — |
| `alterarPapel()` (método) | Boolean | Altera o papel atribuído à conta, mediante autorização administrativa. | — |
| `Perfil` (relação) | Associação | Cada conta possui obrigatoriamente um perfil associado. | 1 ↔ 1 |
| `Lista` (relação) | Associação | Uma conta pode criar várias listas pessoais. | 1 ↔ 0..* |


## 2. Perfil

Representa os dados de identificação e personalização associados a uma conta, permitindo configurar as preferências individuais do utilizador.

| Atributo / Método / Relação | Tipo | Descrição | Multiplicidade |
|---|---|---|---|
| `perfil_ID` (atributo) | Integer (PK) | Identificador único do perfil. | — |
| `conta_ID` (atributo) | Integer (FK, UNIQUE) | Identificador da conta associada. | — |
| `nome_utilizador` (atributo) | String | Nome apresentado no programa. | — |
| `avatar` (atributo) | String | Referência ao avatar do perfil (opcional). | — |
| `idioma` (atributo) | String / Enum | Preferência de idioma para a interface. | — |
| `atualizarPerfil()` (método) | Boolean | Atualiza os dados de identificação do perfil. | — |
| `alterarAvatar()` (método) | Boolean | Atualiza o avatar associado ao perfil. | — |
| `alterarIdioma()` (método) | Boolean | Modifica a preferência de idioma da interface. | — |
| `Conta` (relação) | Associação | Cada perfil está obrigatoriamente associado a uma única conta. | 1 ↔ 1 |

## 3. ProdutoQuimico

Representa uma substância química, elemento ou composto, natural ou sintético, com composição química fixa e bem definida, registada na biblioteca geral do ChemSafe.

| Atributo / Método / Relação | Tipo | Descrição | Multiplicidade |
|---|---|---|---|
| `produto_ID` (atributo) | Integer (PK) | Identificador único do composto. | — |
| `nome_comum` (atributo) | String (NOT NULL) | Nome comum do composto. | — |
| `nome_IUPAC` (atributo) | String | Nome do composto segundo a nomenclatura IUPAC. | — |
| `CAS` (atributo) | String (UNIQUE, NULL permitido) | Número de registo CAS, quando disponível. | — |
| `pubchem_ID` (atributo) | Integer | Identificador do composto na base de dados PubChem. | — |
| `formula_quimica` (atributo) | String | Fórmula molecular do composto. | — |
| `massa_molar` (atributo) | Decimal | Massa molar, expressa em g/mol. | — |
| `massa_volumica` (atributo) | Decimal | Massa volúmica, expressa em g/cm³, nas condições de referência definidas. | — |
| `estado_fisico` (atributo) | Enum | Estado físico à temperatura ambiente: sólido, líquido ou gasoso. | — |
| `ativo` (atributo) | Boolean | Indica se o produto está atualmente disponível na biblioteca geral. | — |
| `consultarPropriedades()` (método) | Object | Disponibiliza as propriedades físico-químicas do composto. | — |
| `consultarPerigos()` (método) | List | Obtém as classificações de perigo associadas ao produto. | — |
| `consultarFichasSeguranca()` (método) | List | Obtém as fichas de segurança associadas ao produto. | — |
| `consultarIncompatibilidades()` (método) | List | Obtém as incompatibilidades registadas para o produto. | — |
| `atualizarProduto()` (método) | Boolean | Atualiza os dados do produto químico. | — |
| `desativarProduto()` (método) | Boolean | Retira o produto da disponibilidade da biblioteca sem eliminar necessariamente o registo. | — |
| `ListaProduto` (relação) | Associação | Um produto pode estar associado a várias entradas de listas pessoais. | 1 ↔ 0..* |
| `ProdutoPerigo` (relação) | Associação | Um produto pode estar associado a várias classificações de perigo. | 1 ↔ 0..* |
| `FichaSeguranca` (relação) | Associação | Um produto pode possuir várias fichas de segurança. | 1 ↔ 0..* |
| `Armazenamento` (relação) | Associação | Um produto pode possuir vários registos de armazenamento. | 1 ↔ 0..* |
| `Incompatibilidade` (relação) | Associação | Um produto pode participar em várias incompatibilidades, quer como produto A, quer como produto B. | 1 ↔ 0..* |

## 4. Lista

Representa uma lista pessoal criada por uma conta, permitindo organizar e agrupar produtos químicos existentes na biblioteca geral.

| Atributo / Método / Relação | Tipo | Descrição | Multiplicidade |
|---|---|---|---|
| `lista_ID` (atributo) | Integer (PK) | Identificador único da lista. | — |
| `conta_ID` (atributo) | Integer (FK) | Identificador da conta proprietária da lista. | — |
| `nome` (atributo) | String | Nome atribuído à lista. | — |
| `descricao` (atributo) | String | Descrição ou finalidade da lista. | — |
| `data_criacao` (atributo) | DateTime | Data de criação da lista. | — |
| `criarLista()` (método) | Boolean | Cria uma nova lista pessoal. | — |
| `editarLista()` (método) | Boolean | Atualiza o nome ou a descrição da lista. | — |
| `eliminarLista()` (método) | Boolean | Elimina a lista e as respetivas associações a produtos. | — |
| `adicionarProduto()` (método) | Boolean | Associa um produto químico à lista. | — |
| `removerProduto()` (método) | Boolean | Remove a associação de um produto à lista. | — |
| `Conta` (relação) | Associação | Cada lista pertence obrigatoriamente a uma única conta. | 0..* ↔ 1 |
| `ListaProduto` (relação) | Associação | Uma lista pode conter várias associações a produtos químicos. | 1 ↔ 0..* |

## 5. ListaProduto

Representa a associação entre uma lista pessoal e um produto químico, permitindo estabelecer uma relação muitos-para-muitos entre listas e produtos.

| Atributo / Método / Relação | Tipo | Descrição | Multiplicidade |
|---|---|---|---|
| `lista_ID` (atributo) | Integer (PK, FK) | Identificador da lista associada. | — |
| `produto_ID` (atributo) | Integer (PK, FK) | Identificador do produto químico associado. | — |
| `data_adicao` (atributo) | DateTime | Data de adição do composto à lista. | — |
| `associarProduto()` (método) | Boolean | Cria uma associação entre um produto e uma lista. | — |
| `removerAssociacao()` (método) | Boolean | Remove a associação entre um produto e uma lista. | — |
| `Lista` (relação) | Associação | Cada registo de associação pertence a uma única lista. | 0..* ↔ 1 |
| `ProdutoQuimico` (relação) | Associação | Cada registo de associação referencia um único produto químico. | 0..* ↔ 1 |

## 6. Perigo

Representa um tipo de perigo incluído no catálogo GHS/CLP, armazenando a respetiva classificação, categoria, código H e informação descritiva.

| Atributo / Método / Relação | Tipo | Descrição | Multiplicidade |
|---|---|---|---|
| `perigo_ID` (atributo) | Integer (PK) | Identificador único do possível perigo. | — |
| `codigo_H` (atributo) | String (UNIQUE) | Código H oficial associado ao perigo. | — |
| `classe_perigo` (atributo) | String | Classe geral de perigo. | — |
| `categoria_perigo` (atributo) | String | Categoria associada à classe de perigo. | — |
| `pictograma_GHS` (atributo) | String | Referência ao pictograma GHS aplicável. | — |
| `palavra_sinal` (atributo) | String / Enum | Palavra associada à classificação: «Perigo» ou «Atenção». | — |
| `descricao` (atributo) | String | Frase H associada à classificação de perigo. | — |
| `consultarDescricao()` (método) | String | Disponibiliza a descrição correspondente ao perigo. | — |
| `consultarProdutosAssociados()` (método) | List | Obtém os produtos químicos associados à classificação. | — |
| `ProdutoPerigo` (relação) | Associação | Um perigo pode estar associado a várias entradas de produtos classificados. | 1 ↔ 0..* |

## 7. ProdutoPerigo

Representa a associação entre um produto químico e uma classificação de perigo, permitindo registar a fonte documental e a data de validação da classificação.

| Atributo / Método / Relação | Tipo | Descrição | Multiplicidade |
|---|---|---|---|
| `produto_ID` (atributo) | Integer (PK, FK) | Identificador do produto químico associado. | — |
| `perigo_ID` (atributo) | Integer (PK, FK) | Identificador da classificação de perigo associada. | — |
| `fonte` (atributo) | String | Referência documental que sustenta a classificação. | — |
| `data_validacao` (atributo) | Date | Data em que a classificação foi validada. | — |
| `validarAssociacao()` (método) | Boolean | Regista a validação da associação entre produto e perigo. | — |
| `atualizarFonte()` (método) | Boolean | Atualiza a referência documental da classificação. | — |
| `ProdutoQuimico` (relação) | Associação | Cada registo de associação corresponde a um único produto químico. | 0..* ↔ 1 |
| `Perigo` (relação) | Associação | Cada registo de associação corresponde a uma única classificação de perigo. | 0..* ↔ 1 |

## 8. LocalArmazenamento

Representa um local físico destinado ao armazenamento de produtos químicos, permitindo definir características, condições ambientais e uma possível hierarquia entre locais.

| Atributo / Método / Relação | Tipo | Descrição | Multiplicidade |
|---|---|---|---|
| `local_ID` (atributo) | Integer (PK) | Identificador único do local. | — |
| `nome` (atributo) | String | Nome do local de armazenamento. | — |
| `tipo_local` (atributo) | String | Tipo de local, como armazém, sala, armário ou hotte. | — |
| `capacidade_maxima` (atributo) | Decimal | Capacidade máxima definida para o armazenamento no local. | — |
| `temperatura_min` (atributo) | Decimal | Valor mínimo de temperatura recomendado para o local. | — |
| `temperatura_max` (atributo) | Decimal | Valor máximo de temperatura recomendado para o local. | — |
| `descricao` (atributo) | String | Informação adicional relativa ao local. | — |
| `local_pai_ID` (atributo) | Integer (FK, NULL permitido) | Referência ao local ou ambiente hierarquicamente superior. | — |
| `consultarCapacidade()` (método) | Decimal | Consulta a capacidade máxima definida para o local. | — |
| `consultarConteudo()` (método) | List | Obtém os registos de armazenamento associados ao local. | — |
| `criarSubLocal()` (método) | Boolean | Cria ou associa um novo sublocal na hierarquia. | — |
| `atualizarLocal()` (método) | Boolean | Atualiza as características do local. | — |
| `LocalArmazenamento` (pai) (relação) | Associação recursiva | Um local pode estar associado a, no máximo, um local superior. | 0..* ↔ 0..1 |
| `Armazenamento` (relação) | Associação | Um local pode possuir vários registos de armazenamento. | 1 ↔ 0..* |

## 9. Armazenamento

Representa um registo da presença de determinado produto químico num local físico, incluindo a quantidade, unidade e informação temporal associada.

| Atributo / Método / Relação | Tipo | Descrição | Multiplicidade |
|---|---|---|---|
| `armazenamento_ID` (atributo) | Integer (PK) | Identificador único do registo de armazenamento. | — |
| `produto_ID` (atributo) | Integer (FK) | Identificador do produto químico armazenado. | — |
| `local_ID` (atributo) | Integer (FK) | Identificador do local onde o produto se encontra. | — |
| `quantidade` (atributo) | Decimal | Quantidade registada do produto químico. | — |
| `unidade` (atributo) | String | Unidade utilizada para representar a quantidade. | — |
| `data_registo` (atributo) | DateTime | Data em que o registo foi criado. | — |
| `data_validade` (atributo) | Date | Data de validade do produto ou registo, quando aplicável. | — |
| `registarArmazenamento()` (método) | Boolean | Cria um novo registo de armazenamento. | — |
| `atualizarQuantidade()` (método) | Boolean | Atualiza a quantidade registada para determinado produto e local. | — |
| `atualizarLocal()` (método) | Boolean | Atualiza o local associado ao registo. | — |
| `removerRegisto()` (método) | Boolean | Remove um registo de armazenamento. | — |
| `ProdutoQuimico` (relação) | Associação | Cada registo de armazenamento corresponde a um único produto químico. | 0..* ↔ 1 |
| `LocalArmazenamento` (relação) | Associação | Cada registo de armazenamento corresponde a um único local físico. | 0..* ↔ 1 |

## 10. FichaSeguranca

Representa uma Ficha de Dados de Segurança (FDS) associada a um produto químico, permitindo armazenar diferentes versões, idiomas e fornecedores.

| Atributo / Método / Relação | Tipo | Descrição | Multiplicidade |
|---|---|---|---|
| `ficha_ID` (atributo) | Integer (PK) | Identificador único da ficha de segurança. | — |
| `produto_ID` (atributo) | Integer (FK) | Identificador do produto químico associado. | — |
| `versao` (atributo) | String | Identificação da versão da ficha. | — |
| `data_emissao` (atributo) | Date | Data de emissão da ficha de segurança. | — |
| `data_revisao` (atributo) | Date | Data da última revisão da ficha. | — |
| `idioma` (atributo) | String | Idioma em que a ficha está disponível. | — |
| `fornecedor` (atributo) | String | Entidade responsável pela ficha. | — |
| `documento` (atributo) | String | Localização ou referência do ficheiro da ficha. | — |
| `consultarFicha()` (método) | File / String | Permite consultar ou aceder ao documento da ficha. | — |
| `atualizarFicha()` (método) | Boolean | Atualiza a informação ou o documento da ficha. | — |
| `eliminarFicha()` (método) | Boolean | Remove uma ficha de segurança do sistema. | — |
| `ProdutoQuimico` (relação) | Associação | Cada ficha de segurança está associada a um único produto químico. | 0..* ↔ 1 |

## 11. Incompatibilidade

Representa uma incompatibilidade registada entre dois produtos químicos, permitindo documentar a justificação e a fonte que sustenta essa relação.

| Atributo / Método / Relação | Tipo | Descrição | Multiplicidade |
|---|---|---|---|
| `incompatibilidade_ID` (atributo) | Integer (PK) | Identificador único da incompatibilidade. | — |
| `produto_A_ID` (atributo) | Integer (FK) | Referência ao primeiro produto químico associado. | — |
| `produto_B_ID` (atributo) | Integer (FK) | Referência ao segundo produto químico associado. | — |
| `motivo` (atributo) | String | Justificação documental da incompatibilidade. | — |
| `fonte` (atributo) | String | Referência documental que sustenta o registo. | — |
| `data_validacao` (atributo) | Date | Data da validação da incompatibilidade. | — |
| `consultarIncompatibilidade()` (método) | String | Disponibiliza a informação relativa à incompatibilidade. | — |
| `validarIncompatibilidade()` (método) | Boolean | Regista a validação da incompatibilidade. | — |
| `atualizarIncompatibilidade()` (método) | Boolean | Atualiza a justificação ou fonte documental. | — |
| `ProdutoQuimico` (A) (relação) | Associação | Cada incompatibilidade identifica um produto no papel A. | 0..* ↔ 1 |
| `ProdutoQuimico` (B) (relação) | Associação | Cada incompatibilidade identifica um produto no papel B. | 0..* ↔ 1 |






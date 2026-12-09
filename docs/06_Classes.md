# 06 — Classes do ChemSafe

## 1. Introdução às classes do ChemSafe

O diagrama de classes representa, numa perspetiva orientada a objetos, os principais conceitos do ChemSafe, os seus atributos, as operações relevantes e as relações estabelecidas entre eles. Cada classe agrupa informação e responsabilidades relacionadas com uma determinada área funcional do sistema.

Este modelo é conceptual e complementa, mas não substitui, o modelo entidade-relação nem o esquema físico da base de dados. Por esse motivo, as dependências entre classes são representadas através de associações e multiplicidades, em vez de se reproduzirem sistematicamente as chaves estrangeiras utilizadas na implementação relacional.

Para cada classe são identificados os principais atributos, operações e relações. Os nomes e tipos apresentados descrevem o domínio da aplicação e não implicam que cada operação corresponda a um método literal de uma classe JavaScript/React ou a uma função SQL.

- **Atributos:** representam as características ou informação associada a cada objeto.
- **Operações:** representam comportamentos ou responsabilidades conceptualmente associados à classe.
- **Associações:** representam as relações entre instâncias de diferentes classes.
- **Multiplicidade:** indica quantas instâncias podem participar numa relação.

### 1.1. Convenções de modelação

- Os identificadores podem ser mencionados na descrição das classes, mas não são assinalados como `PK` ou `FK` no diagrama conceptual.
- As referências a outras classes são representadas por associações, e não pela repetição de atributos de chave estrangeira.
- `ListaProduto`, `ProdutoPerigo` e `Armazenamento` são modelados como classes associativas/de ligação, uma vez que representam relações que possuem atributos próprios.
- As restrições específicas da base de dados, como `PRIMARY KEY`, `FOREIGN KEY`, `UNIQUE` e `NOT NULL`, pertencem sobretudo ao modelo relacional e ao diagrama físico. Só devem surgir no diagrama de classes quando forem relevantes como regra do domínio.
- Os tipos são apresentados de forma conceptual e uniforme. Tipos próprios de implementação SQL ou JavaScript podem ser detalhados na documentação da base de dados e do código.

As multiplicidades utilizadas são:

| Multiplicidade | Significado |
|---|---|
| 1 | Exatamente uma instância. |
| 0..1 | Nenhuma ou uma instância. |
| 0..* | Nenhuma ou várias instâncias. |
| 1..* | Uma ou várias instâncias. |

## 2. Tabela geral das classes

O modelo do ChemSafe contempla 18 classes, divididas entre 11 classes principais e 7 classes auxiliares, destinadas sobretudo à gestão e integração de informação proveniente de fontes externas.

| Código | Classe | Descrição |
|---|---|---|
| CL01 | Conta | Representa uma conta de acesso ao ChemSafe e o respetivo papel. |
| CL02 | Perfil | Armazena os dados pessoais e as preferências associados a uma conta. |
| CL03 | ProdutoQuimico | Representa um produto químico presente no catálogo. |
| CL04 | Lista | Representa uma lista pessoal de produtos químicos. |
| CL05 | ListaProduto | Representa a associação entre uma lista e um produto químico. |
| CL06 | Perigo | Representa uma classificação de perigo GHS/CLP. |
| CL07 | ProdutoPerigo | Regista a associação entre produtos químicos e classificações de perigo. |
| CL08 | LocalArmazenamento | Representa um local físico destinado ao armazenamento de produtos químicos. |
| CL09 | Armazenamento | Representa a presença de determinado produto num local de armazenamento. |
| CL10 | FichaSeguranca | Representa uma Ficha de Dados de Segurança associada a um produto. |
| CL11 | Incompatibilidade | Representa uma relação de incompatibilidade entre dois produtos químicos. |
| CL12 | CandidatoPubChem | Armazena produtos identificados através do PubChem que aguardam validação. |
| CL13 | ProdutoNIST | Regista a associação entre um produto químico e os seus dados de identificação provenientes do NIST. |
| CL14 | PropriedadeNIST | Armazena propriedades físico-químicas provenientes do NIST. |
| CL15 | ProdutoSVHC | Regista informação relativa a substâncias identificadas como SVHC pela ECHA. |
| CL16 | ProdutoAutorizacao | Regista informação regulamentar relacionada com processos de autorização da ECHA. |
| CL17 | ProdutoRestricao | Regista informação relativa a restrições regulamentares da ECHA. |
| CL18 | ReferenciaArmazenamento | Armazena referências e recomendações associadas aos locais de armazenamento. |

## 3. Classes principais

### 3.1. Conta

Representa uma conta de acesso ao ChemSafe, incluindo os dados de autenticação e o papel atribuído ao utilizador.

| Atributo / Operação | Tipo | Descrição |
|---|---|---|
| `conta_ID` | Integer | Identificador único da conta. |
| `email` | String | Endereço de correio eletrónico. |
| `password_hash` | String | Hash da palavra-passe. |
| `papel` | Enum | Define se a conta pertence a um utilizador ou administrador. |
| `data_criacao` | DateTime | Data de criação da conta. |
| `registarConta()` | Boolean | Cria uma nova conta. |
| `iniciarSessao()` | Boolean | Valida as credenciais de acesso. |
| `terminarSessao()` | void | Termina a sessão atual. |
| `alterarPapel()` | Boolean | Altera o papel atribuído à conta. |

**Relações:**
- Uma conta pode possuir zero ou um perfil.
- Uma conta pode criar várias listas pessoais.

### 3.2. Perfil

Representa os dados de identificação e personalização associados a uma conta.

| Atributo / Operação | Tipo | Descrição |
|---|---|---|
| `perfil_ID` | Integer | Identificador único do perfil. |
| `nome_utilizador` | String | Nome apresentado no sistema. |
| `avatar` | String | Referência ao avatar do perfil (opcional). |
| `idioma` | String | Preferência de idioma da interface. |
| `atualizarPerfil()` | Boolean | Atualiza os dados do perfil. |
| `alterarAvatar()` | Boolean | Atualiza o avatar. |
| `alterarIdioma()` | Boolean | Altera a preferência de idioma. |

**Relação:**
- Cada perfil pertence obrigatoriamente a uma única conta. Uma conta pode ter, no máximo, um perfil.

### 3.3. ProdutoQuimico

Representa uma substância química, elemento ou composto registado no catálogo geral do ChemSafe.

| Atributo / Operação | Tipo | Descrição |
|---|---|---|
| `produto_ID` | Integer | Identificador único do produto. |
| `nome_comum` | String | Nome comum do composto. |
| `nome_IUPAC` | String | Nome segundo a nomenclatura IUPAC (opcional). |
| `CAS` | String | Número de registo CAS, quando disponível. |
| `pubchem_ID` | Integer | Identificador do composto no PubChem, quando disponível. |
| `formula_quimica` | String | Fórmula química do composto. |
| `massa_molar` | Decimal | Massa molar do composto. |
| `massa_volumica` | Decimal | Massa volúmica do composto, quando conhecida. |
| `estado_fisico` | Enum | Estado físico: sólido, líquido ou gasoso. |
| `ativo` | Boolean | Indica se o produto está disponível no catálogo. |
| `consultarPropriedades()` | Objeto estruturado | Disponibiliza as propriedades físico-químicas. |
| `consultarPerigos()` | Lista | Obtém as classificações de perigo associadas. |
| `consultarFichasSeguranca()` | Lista | Obtém as fichas de segurança associadas. |
| `consultarIncompatibilidades()` | Lista | Obtém as incompatibilidades registadas. |
| `atualizarProduto()` | Boolean | Atualiza os dados do produto. |
| `desativarProduto()` | Boolean | Desativa o produto sem eliminar necessariamente o registo. |

**Relações:**
- Um produto pode estar associado a várias listas, classificações de perigo, fichas de segurança e registos de armazenamento.
- Um produto pode participar em várias incompatibilidades.
- Um produto pode possuir informação complementar proveniente do NIST e da ECHA.

### 3.4. Lista

Representa uma lista pessoal criada por uma conta, permitindo organizar produtos químicos existentes no catálogo.

| Atributo / Operação | Tipo | Descrição |
|---|---|---|
| `lista_ID` | Integer | Identificador único da lista. |
| `nome` | String | Nome atribuído à lista. |
| `descricao` | Text | Descrição ou finalidade da lista (opcional). |
| `data_criacao` | DateTime | Data de criação da lista. |
| `cor` | String | Cor associada à lista. |
| `criarLista()` | Boolean | Cria uma nova lista pessoal. |
| `editarLista()` | Boolean | Atualiza os dados da lista. |
| `eliminarLista()` | Boolean | Elimina a lista e as respetivas associações. |
| `adicionarProduto()` | Boolean | Adiciona um produto à lista. |
| `removerProduto()` | Boolean | Remove um produto da lista. |

**Relações:**
- Cada lista pertence a uma única conta.
- Uma lista pode conter várias associações a produtos através de `ListaProduto`.

### 3.5. ListaProduto

Representa a associação entre uma lista pessoal e um produto químico. É uma classe associativa/de ligação que materializa a relação muitos-para-muitos e permite registar informação própria da associação, como a data de adição.

| Atributo / Operação | Tipo | Descrição |
|---|---|---|
| `data_adicao` | DateTime | Data de adição do produto à lista. |
| `associarProduto()` | Boolean | Cria uma associação entre produto e lista. |
| `removerAssociacao()` | Boolean | Remove a associação existente. |

**Relações:**
- Cada registo pertence a uma única lista e referencia um único produto químico.
- Uma lista e um produto podem participar em várias associações, respeitando a chave primária composta.

### 3.6. Perigo

Representa uma classificação de perigo incluída no sistema GHS/CLP, armazenando o respetivo código e informação descritiva.

| Atributo / Operação | Tipo | Descrição |
|---|---|---|
| `perigo_ID` | Integer | Identificador único do perigo. |
| `codigo_H` | String | Código H associado ao perigo. |
| `classe_perigo` | String | Classe geral de perigo. |
| `categoria_perigo` | String | Categoria associada à classe. |
| `pictograma_GHS` | String | Referência ao pictograma aplicável (opcional). |
| `palavra_sinal` | String | Palavra de sinalização, quando aplicável. |
| `descricao` | Text | Descrição da classificação de perigo. |
| `consultarDescricao()` | String | Disponibiliza a descrição do perigo. |
| `consultarProdutosAssociados()` | Lista | Obtém os produtos associados. |

**Relação:**
- Um perigo pode estar associado a vários registos de classificação de produtos através de `ProdutoPerigo`.

### 3.7. ProdutoPerigo

Representa a associação entre um produto químico e uma classificação de perigo. É uma classe associativa/de ligação porque a relação possui informação própria, nomeadamente o tipo de classificação, a fonte documental e o respetivo período de validade.

| Atributo / Operação | Tipo | Descrição |
|---|---|---|
| `produtoPerigo_ID` | BigInt | Identificador único da associação. |
| `classe_perigo` | String | Classe de perigo específica do registo (opcional). |
| `categoria_perigo` | String | Categoria de perigo específica do registo (opcional). |
| `tipo_classificacao` | String | Tipo de classificação, por exemplo, harmonizada ou outra. |
| `fonte` | String | Referência documental que sustenta a classificação. |
| `ATP` | String | Referência à adaptação ao progresso técnico, quando aplicável. |
| `data_inicio` | Date | Início da validade da classificação (opcional). |
| `data_fim` | Date | Fim da validade da classificação (opcional). |
| `data_validacao` | Date | Data de validação do registo. |
| `validarAssociacao()` | Boolean | Regista a validação da associação. |
| `atualizarFonte()` | Boolean | Atualiza a referência documental. |

**Relações:**
- Cada registo está associado a um único produto e a um único perigo.
- Um produto e um perigo podem participar em vários registos de associação.

### 3.8. LocalArmazenamento

Representa um local físico destinado ao armazenamento de produtos químicos, permitindo definir as suas características e uma possível hierarquia entre locais.

| Atributo / Operação | Tipo | Descrição |
|---|---|---|
| `local_ID` | Integer | Identificador único do local. |
| `nome` | String | Nome do local de armazenamento. |
| `tipo_local` | String | Tipo de local, como armazém, sala ou armário. |
| `capacidade_maxima` | Decimal | Capacidade máxima definida (opcional). |
| `unidade_capacidade` | String | Unidade utilizada para representar a capacidade (opcional). |
| `temperatura_min` | Decimal | Limite mínimo de temperatura (opcional). |
| `temperatura_max` | Decimal | Limite máximo de temperatura (opcional). |
| `descricao` | Text | Informação adicional relativa ao local (opcional). |
| `consultarCapacidade()` | Decimal | Consulta a capacidade máxima definida. |
| `consultarConteudo()` | Lista | Obtém os registos de armazenamento associados. |
| `associarLocalPai()` | Boolean | Define o local hierarquicamente superior. |
| `atualizarLocal()` | Boolean | Atualiza as características do local. |

**Relações:**
- Um local pode estar associado a zero ou um local superior.
- Um local pode conter vários locais subordinados.
- Um local pode possuir vários registos de armazenamento.
- Um local pode ter várias referências de armazenamento associadas.

### 3.9. Armazenamento

Representa a presença de determinado produto químico num local físico. É uma classe associativa/de ligação com atributos próprios, como a quantidade, a unidade e as datas associadas ao registo.

| Atributo / Operação | Tipo | Descrição |
|---|---|---|
| `armazenamento_ID` | Integer | Identificador único do registo. |
| `quantidade` | Decimal | Quantidade registada do produto. |
| `unidade` | String | Unidade utilizada para representar a quantidade. |
| `data_registo` | DateTime | Data de criação do registo. |
| `data_validade` | Date | Data de validade, quando aplicável. |
| `registarArmazenamento()` | Boolean | Cria um registo de armazenamento. |
| `atualizarQuantidade()` | Boolean | Atualiza a quantidade registada. |
| `atualizarLocal()` | Boolean | Atualiza o local associado. |
| `removerRegisto()` | Boolean | Remove um registo de armazenamento. |

**Relações:**
- Cada registo corresponde a um único produto químico e a um único local.
- Um produto e um local podem estar associados a registos de armazenamento. A eventual regra que impede mais do que um registo para o mesmo par produto/local deve ser confirmada no esquema SQL antes de ser apresentada como restrição efetivamente aplicada.

### 3.10. FichaSeguranca

Representa uma Ficha de Dados de Segurança (FDS) associada a um produto químico, permitindo armazenar diferentes versões e idiomas.

| Atributo / Operação | Tipo | Descrição |
|---|---|---|
| `ficha_ID` | Integer | Identificador único da ficha. |
| `versao` | String | Identificação da versão da ficha. |
| `data_emissao` | Date | Data de emissão da ficha. |
| `data_revisao` | Date | Data da última revisão (opcional). |
| `idioma` | String | Idioma em que a ficha está disponível. |
| `fornecedor` | String | Entidade responsável pela ficha. |
| `documento` | String | Localização ou referência do ficheiro. |
| `acederDocumento()` | String | Permite consultar o documento. |
| `atualizarFicha()` | Boolean | Atualiza a informação ou o documento. |
| `eliminarFicha()` | Boolean | Remove uma ficha do sistema. |

**Relação:**
- Cada ficha está associada a um único produto químico.
- Um produto pode possuir várias fichas de segurança.

### 3.11. Incompatibilidade

Representa uma incompatibilidade registada entre dois produtos químicos, permitindo documentar a respetiva justificação e fonte.

| Atributo / Operação | Tipo | Descrição |
|---|---|---|
| `incompatibilidade_ID` | Integer | Identificador único da incompatibilidade. |
| `motivo` | Text | Justificação da incompatibilidade. |
| `fonte` | String | Referência documental que sustenta o registo. |
| `data_validacao` | Date | Data de validação (opcional). |
| `consultarIncompatibilidade()` | String | Disponibiliza a informação da incompatibilidade. |
| `atualizarIncompatibilidade()` | Boolean | Atualiza a justificação ou fonte documental. |

**Relações:**
- Cada incompatibilidade relaciona dois produtos químicos distintos, identificados pelos papéis «produto A» e «produto B».
- Um produto pode participar em várias incompatibilidades, em qualquer um dos dois papéis.
- A regra de não permitir autorrelações deve ser respeitada. A prevenção de duplicados para o mesmo par, independentemente da ordem A/B, deve ser confirmada na implementação antes de ser descrita como restrição garantida pela base de dados.

## 4. Classes auxiliares

As classes auxiliares complementam as entidades principais e permitem integrar informação obtida através de fontes externas. A sua utilização contribui para a rastreabilidade dos dados e para a manutenção de informação científica e regulamentar associada aos produtos e locais.

### 4.1. CandidatoPubChem

Armazena informação sobre produtos químicos obtida através do PubChem, antes da sua integração definitiva no catálogo.

| Atributo | Tipo | Descrição |
|---|---|---|
| `candidato_ID` | Integer | Identificador do candidato. |
| `pubchem_CID` | Integer | Identificador do composto no PubChem. |
| `nome_comum` | String | Nome comum identificado. |
| `nome_IUPAC` | String | Nome IUPAC, quando disponível. |
| `CAS` | String | Número CAS, quando disponível. |
| `formula_quimica` | String | Fórmula química. |
| `estado` | Enum | Estado do candidato: pendente, aceite ou rejeitado. |
| `motivo_rejeicao` | String | Justificação da rejeição, quando aplicável. |
| `data_decisao` | DateTime | Data da decisão (opcional). |
| `data_consulta` | DateTime | Data da consulta ao PubChem. |
| `ultima_atualizacao` | DateTime | Data da última atualização. |
| `dados_originais` | JSON | Dados originais obtidos da fonte. |

**Relações:**
- Um candidato pode estar associado a uma conta com papel de administrador, responsável pela decisão.
- Um candidato aceite pode ficar associado ao produto criado no catálogo.

### 4.2. ProdutoNIST

Regista a associação entre um produto químico do catálogo e a informação de identificação proveniente do NIST.

| Atributo | Tipo | Descrição |
|---|---|---|
| `nist_ID` | Integer | Identificador do registo NIST. |
| `identificador_NIST` | String | Identificador atribuído pelo NIST. |
| `nome_NIST` | String | Nome utilizado na fonte. |
| `formula_NIST` | String | Fórmula química indicada na fonte. |
| `massa_molar_NIST` | Decimal | Massa molar indicada na fonte. |
| `inchi` | String | Identificador químico InChI. |
| `inchikey` | String | Identificador InChIKey. |
| `url_fonte` | String | Endereço da fonte de informação. |
| `data_consulta` | Date | Data da consulta. |
| `data_importacao` | DateTime | Data de importação para o sistema. |

**Relação:**
- Cada registo corresponde a um único produto químico.
- Cada produto pode possuir, no máximo, um registo de identificação NIST.

### 4.3. PropriedadeNIST

Armazena propriedades físico-químicas obtidas através do NIST, permitindo complementar a informação dos produtos.

| Atributo | Tipo | Descrição |
|---|---|---|
| `propriedade_NIST_ID` | Integer | Identificador da propriedade. |
| `secao` | String | Secção da fonte onde se encontra a informação. |
| `propriedade` | String | Nome da propriedade físico-química. |
| `valor` | String | Valor da propriedade. |
| `unidade` | String | Unidade de medida, quando disponível. |
| `fase` | String | Fase física a que a propriedade se refere. |
| `condicoes` | String | Condições experimentais ou de referência. |
| `metodo` | String | Método utilizado. |
| `referencia` | String | Referência bibliográfica ou documental. |
| `comentario` | String | Informação complementar. |

**Relação:**
- Cada propriedade pertence a um único registo NIST.
- Um registo NIST pode conter várias propriedades.

### 4.4. ProdutoSVHC

Regista informação relativa a substâncias identificadas como SVHC (*Substances of Very High Concern*) pela ECHA.

| Atributo | Tipo | Descrição |
|---|---|---|
| `produtoSVHC_ID` | Integer | Identificador do registo. |
| `nome_substancia` | String | Nome da substância identificada. |
| `numero_EC` | String | Número EC, quando disponível. |
| `CAS` | String | Número CAS, quando disponível. |
| `data_inclusao` | Date | Data de inclusão, quando disponível. |
| `motivo_inclusao` | String | Motivo da identificação. |
| `decisao_url` | String | Referência para a decisão ou informação oficial. |
| `fonte` | String | Fonte dos dados. |
| `data_validacao` | Date | Data de validação da informação. |

**Relação:**
- Cada registo está associado a um produto químico.
- Um produto pode possuir vários registos SVHC.

### 4.5. ProdutoAutorizacao

Regista informação regulamentar relativa a substâncias sujeitas ao processo de autorização da ECHA.

| Atributo | Tipo | Descrição |
|---|---|---|
| `produtoAutorizacao_ID` | Integer | Identificador do registo. |
| `nome_substancia` | String | Nome da substância. |
| `descricao` | String | Descrição complementar (opcional). |
| `numero_EC` | String | Número EC, quando disponível. |
| `CAS` | String | Número CAS, quando disponível. |
| `ultima_data_pedido` | Date | Última data para pedido, quando disponível. |
| `data_sunset` | Date | Data-limite aplicável, quando disponível. |
| `motivo_inclusao` | String | Motivo da inclusão. |
| `numero_entrada` | String | Número de entrada na lista. |
| `fonte` | String | Fonte dos dados. |
| `data_validacao` | Date | Data de validação da informação. |

**Relação:**
- Cada registo está associado a um produto químico.
- Um produto pode possuir vários registos de autorização.

### 4.6. ProdutoRestricao

Regista informação relativa a substâncias e condições abrangidas por restrições regulamentares da ECHA.

| Atributo | Tipo | Descrição |
|---|---|---|
| `produtoRestricao_ID` | Integer | Identificador do registo. |
| `nome_substancia` | String | Nome da substância. |
| `descricao` | String | Descrição complementar (opcional). |
| `numero_EC` | String | Número EC, quando disponível. |
| `CAS` | String | Número CAS, quando disponível. |
| `condicoes_url` | String | Referência para as condições da restrição. |
| `numero_entrada` | String | Número de entrada na lista. |
| `fonte` | String | Fonte dos dados. |
| `data_validacao` | Date | Data de validação da informação. |

**Relação:**
- Cada registo está associado a um produto químico.
- Um produto pode possuir vários registos de restrições.

### 4.7. ReferenciaArmazenamento

Armazena referências e recomendações técnicas associadas aos locais de armazenamento, permitindo documentar as condições e orientações aplicáveis.

| Atributo | Tipo | Descrição |
|---|---|---|
| `referencia_ID` | Integer | Identificador da referência. |
| `entidade` | String | Entidade responsável pela informação. |
| `titulo` | String | Título da referência. |
| `url` | String | Endereço da fonte. |
| `secao` | String | Secção relevante da fonte (opcional). |
| `recomendacao` | Text | Recomendação ou orientação aplicável. |
| `data_consulta` | Date | Data de consulta da fonte. |

**Relação:**
- Cada referência pertence a um único local de armazenamento.
- Um local pode possuir várias referências associadas.

## 5. Relações e multiplicidades principais

A tabela seguinte resume as associações mais relevantes entre as classes do ChemSafe. Nas relações que passam por `ListaProduto`, `ProdutoPerigo` e `Armazenamento`, cada instância da classe de ligação corresponde a uma única instância de cada uma das classes participantes; a relação global entre as classes de origem é, assim, muitos-para-muitos.

| Relação | Multiplicidade | Descrição |
|---|---|---|
| Conta — Perfil | 1 : 0..1 | Uma conta pode ter, no máximo, um perfil; cada perfil pertence a uma conta. |
| Conta — Lista | 1 : 0..* | Uma conta pode criar várias listas pessoais. |
| ProdutoQuimico — FichaSeguranca | 1 : 0..* | Um produto pode possuir várias fichas de segurança. |
| Lista — ListaProduto | 1 : 0..* | Uma lista pode conter várias associações a produtos. |
| ProdutoQuimico — ListaProduto | 1 : 0..* | Um produto pode estar presente em várias listas. |
| ProdutoQuimico — ProdutoPerigo | 1 : 0..* | Um produto pode ter vários registos de classificação de perigo. |
| Perigo — ProdutoPerigo | 1 : 0..* | Uma classificação pode estar associada a vários produtos. |
| ProdutoQuimico — Armazenamento | 1 : 0..* | Um produto pode ter vários registos de armazenamento. |
| LocalArmazenamento — Armazenamento | 1 : 0..* | Um local pode conter vários registos de armazenamento. |
| LocalArmazenamento — LocalArmazenamento | 0..1 : 0..* | Um local pode pertencer a outro local e possuir vários locais subordinados. |
| ProdutoQuimico — Incompatibilidade | 1 : 0..* | Um produto pode participar em várias incompatibilidades. |
| ProdutoQuimico — ProdutoNIST | 1 : 0..1 | Um produto pode possuir, no máximo, um registo de identificação NIST. |
| ProdutoNIST — PropriedadeNIST | 1 : 0..* | Um registo NIST pode conter várias propriedades. |
| ProdutoQuimico — ProdutoSVHC | 1 : 0..* | Um produto pode ter vários registos SVHC. |
| ProdutoQuimico — ProdutoAutorizacao | 1 : 0..* | Um produto pode ter vários registos de autorização. |
| ProdutoQuimico — ProdutoRestricao | 1 : 0..* | Um produto pode ter vários registos de restrições. |
| LocalArmazenamento — ReferenciaArmazenamento | 1 : 0..* | Um local pode possuir várias referências técnicas. |

## 6. Relação com os diagramas e validação

O diagrama de classes deve apresentar as classes, os seus atributos conceptuais, as operações relevantes, as associações e as multiplicidades. Não deve ser utilizado como substituto do diagrama entidade-relação ou do esquema físico da base de dados.

Antes da versão final, as classes e relações aqui descritas devem ser confrontadas com os scripts SQL e com as funcionalidades efetivamente implementadas. Em particular, devem ser confirmados os atributos opcionais, as restrições de unicidade, as cardinalidades e as relações com contas de administrador. Quando uma regra ainda não estiver confirmada na implementação, deve ser identificada como regra pretendida ou ponto por validar, e não como garantia já existente.

## 7. Considerações finais

A estrutura de classes do ChemSafe procura representar tanto as funcionalidades principais do sistema como os mecanismos de integração e organização de informação complementar.

As classes principais asseguram a gestão das contas, do catálogo químico, das classificações de perigo, das fichas de segurança, das incompatibilidades e do armazenamento. As classes auxiliares permitem complementar esses dados com informação proveniente de fontes externas, nomeadamente PubChem, NIST e ECHA, mantendo a respetiva origem e rastreabilidade.

As operações apresentadas representam operações conceptuais associadas às funcionalidades do sistema, não correspondendo necessariamente a métodos implementados diretamente como classes na linguagem utilizada no desenvolvimento.
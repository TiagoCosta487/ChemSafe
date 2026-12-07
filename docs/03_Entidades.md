# 03 — Entidades e Modelo de Dados

## 1. Identificação das entidades

A base de dados do ChemSafe foi desenvolvida para organizar a informação relativa aos produtos químicos, aos respetivos perigos, às condições de armazenamento e aos utilizadores da plataforma.

O modelo de dados é constituído por 11 entidades principais, representadas pelas seguintes tabelas:

| N.º | Entidade | Descrição |
|---:|---|---|
| 1 | Conta | Armazena os dados de autenticação e o papel de cada utilizador. |
| 2 | Perfil | Guarda as informações pessoais e as preferências de cada utilizador. |
| 3 | ProdutoQuimico | Contém a informação de identificação e as propriedades dos produtos químicos. |
| 4 | Lista | Representa listas pessoais de produtos químicos criadas pelos utilizadores. |
| 5 | ListaProduto | Associa produtos químicos às respetivas listas. |
| 6 | Perigo | Armazena os perigos químicos identificados através dos códigos H e da classificação GHS. |
| 7 | ProdutoPerigo | Associa produtos químicos aos perigos que lhes estão atribuídos. |
| 8 | LocalArmazenamento | Define os locais físicos onde os produtos químicos podem ser armazenados. |
| 9 | Armazenamento | Regista os produtos químicos, as quantidades e os locais onde se encontram armazenados. |
| 10 | FichaSeguranca | Guarda os dados de identificação e localização das Fichas de Dados de Segurança (FDS). |
| 11 | Incompatibilidade | Regista as incompatibilidades identificadas entre pares de produtos químicos. |

As entidades `ListaProduto`, `ProdutoPerigo`, `Armazenamento` e `Incompatibilidade` desempenham também funções associativas, permitindo representar relações entre outras entidades.

## 2. Descrição das entidades e respetivos atributos

### 2.1. Conta

A entidade `Conta` representa os utilizadores registados na plataforma ChemSafe. É responsável por armazenar os dados necessários à autenticação e à identificação do papel de cada utilizador no sistema.

| Atributo | Tipo de dado | Descrição |
|---|---|---|
| conta_ID | INT UNSIGNED | Identificador único da conta. |
| email | VARCHAR(254) | Endereço de correio eletrónico utilizado no acesso à plataforma. |
| password_hash | VARCHAR(255) | Palavra-passe armazenada sob a forma de hash. |
| papel | ENUM | Define o papel da conta, podendo ser `utilizador` ou `administrador`. |
| data_criacao | DATETIME | Data e hora de criação da conta. |

O atributo `conta_ID` é a chave primária da entidade. O endereço de correio eletrónico é único, impedindo a existência de duas contas com o mesmo email.

O atributo `papel` permite distinguir os utilizadores comuns dos administradores, determinando as permissões disponíveis na plataforma. A palavra-passe não é armazenada diretamente, sendo guardada através de um mecanismo de hash.

### 2.2. Perfil

A entidade `Perfil` complementa a informação da entidade `Conta`, permitindo guardar dados e preferências associados a cada utilizador.

| Atributo | Tipo de dado | Descrição |
|---|---|---|
| perfil_ID | INT UNSIGNED | Identificador único do perfil. |
| conta_ID | INT UNSIGNED | Identificador da conta à qual o perfil pertence. |
| nome_utilizador | VARCHAR(100) | Nome apresentado na plataforma. |
| avatar | VARCHAR(500) | Referência ou endereço da imagem de perfil. |
| idioma | VARCHAR(10) | Idioma preferencial do utilizador. |

O atributo `perfil_ID` é a chave primária. O atributo `conta_ID` é uma chave estrangeira que estabelece a ligação à entidade `Conta` e possui uma restrição de unicidade.

Esta restrição permite que cada conta tenha, no máximo, um perfil associado. O modelo prevê uma relação de um para um entre as duas entidades, embora a estrutura da base de dados não obrigue à existência de um perfil para todas as contas.

O atributo `idioma` permite guardar a preferência linguística do utilizador, utilizando códigos como `pt`, `en` ou `es`.

### 2.3. ProdutoQuimico

A entidade `ProdutoQuimico` constitui o núcleo da base de dados, armazenando a informação de identificação e as principais propriedades físico-químicas dos produtos presentes no catálogo.

| Atributo | Tipo de dado | Descrição |
|---|---|---|
| produto_ID | INT UNSIGNED | Identificador único do produto químico. |
| nome_comum | VARCHAR(255) | Nome comum ou comercial do produto. |
| nome_IUPAC | VARCHAR(500) | Nome químico segundo a nomenclatura IUPAC. |
| CAS | VARCHAR(30) | Número de identificação atribuído pelo Chemical Abstracts Service. |
| pubchem_ID | INT UNSIGNED | Identificador do composto na base de dados PubChem. |
| formula_quimica | VARCHAR(100) | Fórmula química do composto. |
| massa_molar | DECIMAL(12,6) | Massa molar do produto químico. |
| massa_volumica | DECIMAL(12,6) | Massa volúmica do produto químico, quando conhecida. |
| estado_fisico | ENUM | Estado físico do produto: `solido`, `liquido` ou `gasoso`. |
| ativo | BOOLEAN | Indica se o produto está ativo no catálogo. |

O atributo `produto_ID` é a chave primária da entidade. Os atributos `CAS` e `pubchem_ID` possuem restrições de unicidade quando preenchidos, permitindo evitar a duplicação dos identificadores.

O nome comum, a fórmula química, a massa molar e o estado físico são campos obrigatórios. Os restantes identificadores e propriedades podem não estar disponíveis para todos os produtos.

O atributo `ativo` permite controlar a disponibilidade do produto no catálogo sem exigir a sua eliminação da base de dados.

### 2.4. Lista

A entidade `Lista` representa as listas pessoais criadas pelos utilizadores, permitindo organizar e agrupar produtos químicos de acordo com as suas necessidades.

| Atributo | Tipo de dado | Descrição |
|---|---|---|
| lista_ID | INT UNSIGNED | Identificador único da lista. |
| conta_ID | INT UNSIGNED | Identificador da conta responsável pela lista. |
| nome | VARCHAR(150) | Nome atribuído à lista. |
| descricao | TEXT | Descrição opcional da lista. |
| data_criacao | DATETIME | Data e hora de criação da lista. |
| cor | VARCHAR(20) | Cor associada à identificação visual da lista. |

O atributo `lista_ID` é a chave primária. O atributo `conta_ID` é uma chave estrangeira que estabelece a ligação à entidade `Conta`.

A combinação dos atributos `conta_ID` e `nome` é única, impedindo que o mesmo utilizador crie duas listas com o mesmo nome.

O atributo `cor` possui um valor predefinido (`#2F855A`), permitindo personalizar a identificação visual das listas.

### 2.5. ListaProduto

A entidade `ListaProduto` estabelece a associação entre as listas criadas pelos utilizadores e os produtos químicos existentes no catálogo.

| Atributo | Tipo de dado | Descrição |
|---|---|---|
| lista_ID | INT UNSIGNED | Identificador da lista associada. |
| produto_ID | INT UNSIGNED | Identificador do produto químico associado. |
| data_adicao | DATETIME | Data e hora em que o produto foi adicionado à lista. |

A entidade utiliza uma chave primária composta pelos atributos `lista_ID` e `produto_ID`, impedindo que o mesmo produto seja adicionado mais do que uma vez à mesma lista.

Ambos os atributos são chaves estrangeiras, estabelecendo as relações com as entidades `Lista` e `ProdutoQuimico`.

A relação permite que uma lista contenha vários produtos químicos e que um mesmo produto esteja presente em várias listas. Quando uma lista é eliminada, os respetivos registos em `ListaProduto` também são eliminados automaticamente.

### 2.6. Perigo

A entidade `Perigo` armazena a informação relativa aos perigos associados aos produtos químicos, de acordo com os códigos de advertência de perigo e o sistema de classificação GHS.

| Atributo | Tipo de dado | Descrição |
|---|---|---|
| perigo_ID | INT UNSIGNED | Identificador único do perigo. |
| codigo_H | VARCHAR(10) | Código de advertência de perigo. |
| classe_perigo | VARCHAR(150) | Classe de perigo a que pertence. |
| categoria_perigo | VARCHAR(50) | Categoria correspondente à classificação do perigo. |
| pictograma_GHS | VARCHAR(100) | Identificação do pictograma GHS aplicável. |
| palavra_sinal | VARCHAR(20) | Palavra-sinal associada ao perigo, quando aplicável. |
| descricao | TEXT | Descrição do perigo correspondente. |

O atributo `perigo_ID` é a chave primária. O atributo `codigo_H` é obrigatório e único, permitindo identificar individualmente cada código de advertência.

Os atributos `pictograma_GHS` e `palavra_sinal` podem não estar preenchidos, uma vez que a sua aplicação depende da classificação do perigo.

### 2.7. ProdutoPerigo

A entidade `ProdutoPerigo` estabelece a associação entre os produtos químicos e os perigos que lhes são atribuídos.

| Atributo | Tipo de dado | Descrição |
|---|---|---|
| produtoPerigo_ID | BIGINT UNSIGNED | Identificador único do registo de associação. |
| produto_ID | INT UNSIGNED | Identificador do produto químico. |
| perigo_ID | INT UNSIGNED | Identificador do perigo associado. |
| classe_perigo | VARCHAR(150) | Classe de perigo associada à classificação do produto, quando disponível. |
| categoria_perigo | VARCHAR(50) | Categoria de perigo associada à classificação do produto, quando disponível. |
| tipo_classificacao | VARCHAR(30) | Tipo de classificação utilizado. |
| fonte | VARCHAR(500) | Fonte documental ou referência utilizada para a classificação. |
| ATP | VARCHAR(20) | Identificação da adaptação ao progresso técnico (ATP), quando aplicável. |
| data_inicio | DATE | Data de início da validade da classificação, quando conhecida. |
| data_fim | DATE | Data de fim da validade da classificação, quando conhecida. |
| data_validacao | DATE | Data em que a informação foi validada. |

O atributo `produtoPerigo_ID` é a chave primária da entidade. Os atributos `produto_ID` e `perigo_ID` são chaves estrangeiras que estabelecem a ligação às entidades `ProdutoQuimico` e `Perigo`.

Esta estrutura permite associar vários perigos a um produto químico e associar o mesmo perigo a diferentes produtos.

A tabela guarda também informação complementar sobre a classificação, nomeadamente a fonte utilizada, o tipo de classificação e as datas relevantes.

Não existe uma restrição de unicidade sobre a combinação `produto_ID` e `perigo_ID`, pelo que a base de dados permite a existência de mais do que um registo para o mesmo par de produto e perigo.

### 2.8. LocalArmazenamento

A entidade `LocalArmazenamento` representa os espaços físicos destinados ao armazenamento de produtos químicos, permitindo organizar os locais de forma hierárquica.

| Atributo | Tipo de dado | Descrição |
|---|---|---|
| local_ID | INT UNSIGNED | Identificador único do local. |
| nome | VARCHAR(150) | Nome atribuído ao local de armazenamento. |
| tipo_local | VARCHAR(100) | Tipo ou categoria do local. |
| capacidade_maxima | DECIMAL(12,3) | Capacidade máxima definida para o local. |
| temperatura_min | DECIMAL(8,2) | Temperatura mínima admissível. |
| temperatura_max | DECIMAL(8,2) | Temperatura máxima admissível. |
| descricao | TEXT | Descrição complementar do local. |
| local_pai_ID | INT UNSIGNED | Identificador do local hierarquicamente superior. |
| unidade_capacidade | VARCHAR(30) | Unidade utilizada para representar a capacidade. |

O atributo `local_ID` é a chave primária. O atributo `nome` é único, impedindo a existência de dois locais com o mesmo nome.

O atributo `local_pai_ID` é uma chave estrangeira que referencia a própria entidade `LocalArmazenamento`, permitindo estabelecer relações hierárquicas entre diferentes espaços. Por exemplo, um armário pode estar associado a um laboratório.

Os atributos relativos à capacidade e à temperatura permitem caracterizar as condições definidas para cada local. A base de dados inclui uma restrição que impede que a temperatura mínima seja superior à temperatura máxima, quando ambas estão preenchidas.

A estrutura inclui ainda mecanismos de validação que impedem que um local seja definido como seu próprio local pai e que evitam ciclos na hierarquia.

### 2.9. Armazenamento

A entidade `Armazenamento` regista a localização física e a quantidade de cada produto químico existente nos diferentes locais definidos no sistema.

| Atributo | Tipo de dado | Descrição |
|---|---|---|
| armazenamento_ID | INT UNSIGNED | Identificador único do registo de armazenamento. |
| produto_ID | INT UNSIGNED | Identificador do produto químico armazenado. |
| local_ID | INT UNSIGNED | Identificador do local onde o produto se encontra. |
| quantidade | DECIMAL(12,3) | Quantidade armazenada do produto químico. |
| unidade | VARCHAR(30) | Unidade utilizada para representar a quantidade. |
| data_registo | DATETIME | Data e hora de registo do armazenamento. |
| data_validade | DATE | Data de validade do produto, quando aplicável. |

O atributo `armazenamento_ID` é a chave primária. Os atributos `produto_ID` e `local_ID` são chaves estrangeiras que estabelecem as relações com as entidades `ProdutoQuimico` e `LocalArmazenamento`.

A combinação de `produto_ID` e `local_ID` é única, permitindo manter apenas um registo de armazenamento para cada produto em cada local.

A quantidade é obrigatória e está sujeita a uma restrição que impede a introdução de valores negativos. A unidade permite identificar a forma como a quantidade está expressa, enquanto a data de validade permite acompanhar os produtos sujeitos a prazo de validade.

### 2.10. FichaSeguranca

A entidade `FichaSeguranca` armazena os dados de identificação e localização das Fichas de Dados de Segurança (FDS) associadas aos produtos químicos.

| Atributo | Tipo de dado | Descrição |
|---|---|---|
| ficha_ID | INT UNSIGNED | Identificador único da ficha de segurança. |
| produto_ID | INT UNSIGNED | Identificador do produto químico associado. |
| versao | VARCHAR(50) | Versão ou identificação da ficha. |
| data_emissao | DATE | Data de emissão da ficha. |
| data_revisao | DATE | Data da última revisão, quando disponível. |
| idioma | VARCHAR(10) | Idioma em que a ficha está disponibilizada. |
| fornecedor | VARCHAR(150) | Identificação do fornecedor responsável pela ficha. |
| documento | VARCHAR(500) | Endereço ou referência do documento digital. |

O atributo `ficha_ID` é a chave primária. O atributo `produto_ID` é uma chave estrangeira que estabelece a ligação à entidade `ProdutoQuimico`.

A combinação de `produto_ID`, `fornecedor`, `versao` e `idioma` é única, permitindo distinguir diferentes versões ou idiomas das fichas disponibilizadas para um mesmo produto.

A data de revisão é opcional, mas, quando preenchida, não pode ser anterior à data de emissão.

Esta entidade permite manter a referência às FDS dos produtos químicos, facilitando o acesso à documentação de segurança correspondente.

### 2.11. Incompatibilidade

A entidade `Incompatibilidade` regista relações de incompatibilidade entre dois produtos químicos, permitindo identificar situações que exigem atenção durante o armazenamento.

| Atributo | Tipo de dado | Descrição |
|---|---|---|
| incompatibilidade_ID | INT UNSIGNED | Identificador único da incompatibilidade. |
| produto_A_ID | INT UNSIGNED | Identificador do primeiro produto químico. |
| produto_B_ID | INT UNSIGNED | Identificador do segundo produto químico. |
| motivo | TEXT | Descrição do motivo da incompatibilidade. |
| fonte | VARCHAR(500) | Fonte documental ou referência que fundamenta a incompatibilidade. |
| data_validacao | DATE | Data de validação da informação, quando disponível. |

O atributo `incompatibilidade_ID` é a chave primária. Os atributos `produto_A_ID` e `produto_B_ID` são chaves estrangeiras que referenciam a entidade `ProdutoQuimico`.

A combinação dos dois produtos é única, impedindo o registo repetido do mesmo par de incompatibilidade.

A base de dados utiliza uma restrição que garante que o identificador do produto A é inferior ao identificador do produto B. Existem ainda mecanismos que impedem a associação de um produto consigo próprio e que normalizam automaticamente a ordem dos identificadores.

Esta entidade permite identificar incompatibilidades entre produtos químicos e apoiar a apresentação de alertas informativos aos utilizadores.

## 3. Restrições de integridade e unicidade

A base de dados utiliza diferentes restrições para garantir a consistência e a integridade da informação armazenada.

### 3.1. Chaves primárias

Todas as entidades principais possuem uma chave primária que permite identificar individualmente cada registo.

Na maioria das entidades, a chave primária é um atributo identificador com incremento automático (`AUTO_INCREMENT`). A entidade `ListaProduto` constitui uma exceção, utilizando uma chave primária composta pelos atributos `lista_ID` e `produto_ID`.

### 3.2. Chaves estrangeiras

As chaves estrangeiras estabelecem as relações entre as diferentes entidades e garantem que os registos associados correspondem a elementos existentes na base de dados.

| Entidade | Atributo | Entidade referenciada |
|---|---|---|
| Perfil | conta_ID | Conta |
| Lista | conta_ID | Conta |
| ListaProduto | lista_ID | Lista |
| ListaProduto | produto_ID | ProdutoQuimico |
| ProdutoPerigo | produto_ID | ProdutoQuimico |
| ProdutoPerigo | perigo_ID | Perigo |
| LocalArmazenamento | local_pai_ID | LocalArmazenamento |
| Armazenamento | produto_ID | ProdutoQuimico |
| Armazenamento | local_ID | LocalArmazenamento |
| FichaSeguranca | produto_ID | ProdutoQuimico |
| Incompatibilidade | produto_A_ID | ProdutoQuimico |
| Incompatibilidade | produto_B_ID | ProdutoQuimico |

As regras de eliminação e atualização associadas às chaves estrangeiras variam consoante a relação, permitindo preservar a integridade dos dados e controlar a eliminação de registos dependentes.

### 3.3. Restrições de unicidade

As principais restrições de unicidade definidas no esquema são:

| Entidade | Atributo(s) | Restrição |
|---|---|---|
| Conta | email | Único |
| Perfil | conta_ID | Único |
| ProdutoQuimico | CAS | Único, quando preenchido |
| ProdutoQuimico | pubchem_ID | Único, quando preenchido |
| Lista | conta_ID + nome | Combinação única |
| Perigo | codigo_H | Único |
| ListaProduto | lista_ID + produto_ID | Chave primária composta |
| LocalArmazenamento | nome | Único |
| Armazenamento | produto_ID + local_ID | Combinação única |
| FichaSeguranca | produto_ID + fornecedor + versao + idioma | Combinação única |
| Incompatibilidade | produto_A_ID + produto_B_ID | Combinação única |

A entidade `ProdutoPerigo` não possui uma restrição de unicidade sobre a combinação de produto e perigo, permitindo guardar diferentes registos de classificação para o mesmo par.

### 3.4. Restrições de domínio e validação

Para além das chaves primárias, estrangeiras e restrições de unicidade, existem regras que limitam os valores permitidos em determinados atributos.

- **Conta:** o atributo `papel` apenas aceita os valores `utilizador` e `administrador`.
- **ProdutoQuimico:** o atributo `estado_fisico` apenas aceita os valores `solido`, `liquido` e `gasoso`.
- **ProdutoQuimico:** o atributo `ativo` é booleano e assume o valor verdadeiro por defeito.
- **Lista:** o atributo `cor` possui o valor `#2F855A` por defeito.
- **ProdutoPerigo:** o atributo `tipo_classificacao` assume o valor `outra` por defeito.
- **LocalArmazenamento:** a temperatura mínima não pode ser superior à temperatura máxima, quando ambas estão preenchidas.
- **Armazenamento:** a quantidade não pode assumir valores negativos.
- **FichaSeguranca:** a data de revisão não pode ser anterior à data de emissão.
- **Incompatibilidade:** os dois produtos associados têm de ser diferentes e a identificação do produto A deve ser inferior à do produto B.

A base de dados utiliza ainda mecanismos adicionais de validação através de *triggers*, nomeadamente para impedir ciclos na hierarquia dos locais de armazenamento e normalizar a ordem dos produtos associados às incompatibilidades.

Os atributos definidos como obrigatórios (`NOT NULL`) não podem ficar sem valor. Alguns atributos possuem valores predefinidos, permitindo que a própria base de dados os preencha quando não são indicados durante a inserção de um registo.

## 4. Relações e cardinalidades

As relações entre as entidades permitem representar as ligações existentes entre os diferentes elementos do sistema.

| Entidades relacionadas | Relação | Cardinalidade | Descrição |
|---|---|---|---|
| Conta — Perfil | Um para um | Conta (0..1) — Perfil (1..1) | Uma conta pode ter, no máximo, um perfil. Cada perfil pertence obrigatoriamente a uma conta. |
| Conta — Lista | Um para muitos | Conta (0..N) — Lista (1..1) | Uma conta pode criar várias listas, mas cada lista pertence a uma única conta. |
| Lista — ListaProduto | Um para muitos | Lista (0..N) — ListaProduto (1..1) | Uma lista pode conter vários registos de associação a produtos. |
| ProdutoQuimico — ListaProduto | Um para muitos | ProdutoQuimico (0..N) — ListaProduto (1..1) | Um produto pode estar associado a várias listas. |
| Lista — ProdutoQuimico | Muitos para muitos | N:M | Uma lista pode conter vários produtos e um produto pode pertencer a várias listas. |
| Perigo — ProdutoPerigo | Um para muitos | Perigo (0..N) — ProdutoPerigo (1..1) | Um perigo pode estar associado a vários registos de classificação. |
| ProdutoQuimico — ProdutoPerigo | Um para muitos | ProdutoQuimico (0..N) — ProdutoPerigo (1..1) | Um produto pode possuir vários registos de classificação de perigo. |
| ProdutoQuimico — Perigo | Muitos para muitos | N:M | Um produto pode apresentar vários perigos e um perigo pode estar associado a vários produtos. |
| ProdutoQuimico — Armazenamento | Um para muitos | ProdutoQuimico (0..N) — Armazenamento (1..1) | Um produto pode estar armazenado em vários locais. |
| LocalArmazenamento — Armazenamento | Um para muitos | LocalArmazenamento (0..N) — Armazenamento (1..1) | Um local pode conter vários registos de armazenamento. |
| ProdutoQuimico — LocalArmazenamento | Muitos para muitos | N:M | Um produto pode estar presente em vários locais e um local pode conter vários produtos. |
| ProdutoQuimico — FichaSeguranca | Um para muitos | ProdutoQuimico (0..N) — FichaSeguranca (1..1) | Um produto pode possuir várias fichas de segurança, por exemplo, de diferentes fornecedores ou idiomas. |
| ProdutoQuimico — Incompatibilidade (A) | Um para muitos | ProdutoQuimico (0..N) — Incompatibilidade (1..1) | Um produto pode surgir como primeiro elemento em várias incompatibilidades. |
| ProdutoQuimico — Incompatibilidade (B) | Um para muitos | ProdutoQuimico (0..N) — Incompatibilidade (1..1) | Um produto pode surgir como segundo elemento em várias incompatibilidades. |
| ProdutoQuimico — ProdutoQuimico | Muitos para muitos | N:M | Um produto pode ser incompatível com vários outros produtos, sendo cada relação registada na entidade `Incompatibilidade`. |
| LocalArmazenamento — LocalArmazenamento | Um para muitos | Local pai (0..N) — Local filho (0..1) | Um local pode ter vários locais subordinados, enquanto cada local pode ter, no máximo, um local pai. |

As relações de muitos para muitos são implementadas através das respetivas entidades associativas:

- `ListaProduto` permite estabelecer a relação entre listas e produtos químicos.
- `ProdutoPerigo` permite estabelecer a relação entre produtos químicos e perigos.
- `Armazenamento` permite estabelecer a relação entre produtos químicos e locais de armazenamento.
- `Incompatibilidade` permite registar relações entre pares de produtos químicos.

Na relação hierárquica de `LocalArmazenamento`, o atributo `local_pai_ID` permite associar um local a outro local existente. Quando este atributo não está preenchido, o local não possui um nível superior definido.

## 5. Estruturas auxiliares da base de dados

Para além das 11 entidades principais, a base de dados do ChemSafe contém algumas tabelas auxiliares que suportam funcionalidades complementares. Estas estruturas permitem integrar informação proveniente de fontes externas, acompanhar processos de validação e armazenar referências regulamentares e documentais.

Embora estejam relacionadas com as entidades principais, estas tabelas não fazem parte do conjunto das 11 entidades fundamentais apresentado neste documento.

### 5.1. Importação de dados do PubChem

A tabela `CandidatoPubChem` permite armazenar temporariamente compostos químicos obtidos através da API do PubChem, antes de serem adicionados ao catálogo principal.

Cada candidato contém informação de identificação e propriedades físico-químicas, bem como o estado do processo de validação. O estado pode ser pendente, aceite ou rejeitado. A decisão é tomada por um administrador, ficando registados o responsável, a data e, quando aplicável, o motivo da rejeição.

Quando um candidato é aceite, pode ser associado ao respetivo registo criado na tabela `ProdutoQuimico`. Esta estrutura permite controlar a entrada de informação externa e manter um registo do processo de importação.

### 5.2. Integração com o NIST

A integração com o NIST Chemistry WebBook é suportada por duas tabelas:

- `ProdutoNIST`: associa um produto químico do ChemSafe ao respetivo registo no NIST. Guarda identificadores, nome, fórmula, massa molar, informação estrutural e dados relativos à fonte e à consulta.
- `PropriedadeNIST`: armazena as propriedades físico-químicas obtidas a partir desse registo, incluindo o valor, a unidade, a fase, as condições de medição, o método e as referências disponíveis.

Um produto químico pode ter um registo associado em `ProdutoNIST`, ao qual podem corresponder várias propriedades em `PropriedadeNIST`. Desta forma, a informação proveniente do NIST fica organizada e associada ao produto correspondente no ChemSafe.

### 5.3. Informação regulamentar da ECHA

A integração de informação regulamentar da ECHA é suportada por três tabelas:

- `ProdutoSVHC`: regista informação relativa a substâncias que suscitam elevada preocupação (SVHC), incluindo a identificação da substância, a data e o motivo da inclusão na lista e a respetiva fonte.
- `ProdutoAutorizacao`: guarda informação sobre substâncias abrangidas pela Lista de Autorização, incluindo o número de entrada, as datas regulamentares relevantes e o motivo da inclusão.
- `ProdutoRestricao`: armazena informação sobre substâncias sujeitas a restrições, incluindo o número de entrada e a ligação às condições aplicáveis.

Estas tabelas permitem complementar os registos dos produtos químicos com informação regulamentar relevante, mantendo a associação ao produto correspondente e a identificação das fontes consultadas.

### 5.4. Referências de armazenamento

A tabela `ReferenciaArmazenamento` permite associar recomendações e referências documentais aos locais de armazenamento definidos no ChemSafe.

Cada registo identifica a entidade responsável pela informação, o título do documento, o endereço da fonte, a secção relevante, a recomendação e a data de consulta. Esta estrutura permite documentar e consultar as referências utilizadas para fundamentar as orientações de armazenamento.

### 5.5. Considerações gerais

As tabelas auxiliares complementam o modelo principal sem alterar a sua organização fundamental. Permitem integrar informação externa, acompanhar processos de validação, registar dados regulamentares e documentar recomendações de armazenamento.

A sua utilização contribui para a rastreabilidade e para o enriquecimento da informação disponibilizada pelo ChemSafe, mantendo as 11 entidades principais como núcleo do modelo de dados.
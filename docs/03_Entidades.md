# 3. Entidades do Sistema

## 1. Introdução

O ChemSafe utiliza um modelo de dados relacional para organizar a informação relativa às contas dos utilizadores, substâncias químicas, perigos, fichas de dados de segurança, incompatibilidades, listas pessoais e locais de armazenamento.

O modelo conceptual é constituído por **11 entidades principais**, responsáveis pelas funcionalidades centrais da aplicação, e **7 entidades auxiliares**, destinadas à integração e organização de informação complementar proveniente de fontes externas.

A entidade `ProdutoQuimico` constitui o núcleo do modelo, uma vez que a maioria da informação do sistema se encontra direta ou indiretamente associada a uma substância química.

O catálogo procura representar substâncias químicas individuais, e não produtos comerciais. Quando uma Ficha de Dados de Segurança (FDS) corresponde a uma solução ou mistura, essa diferença é identificada na própria ficha.

## 3. Entidades principais

As 11 entidades principais encontram-se distribuídas por quatro áreas funcionais.

| Área funcional | Entidades | Finalidade |
|---|---|---|
| Utilizadores | Conta, Perfil | Autenticação, identificação e preferências. |
| Catálogo e segurança | ProdutoQuimico, Perigo, ProdutoPerigo, FichaSeguranca, Incompatibilidade | Gestão das substâncias e respetiva informação de segurança. |
| Armazenamento | LocalArmazenamento, Armazenamento | Organização dos espaços físicos e inventário. |
| Organização pessoal | Lista, ListaProduto | Organização individual das substâncias. |

### 3.1. Conta

Representa uma conta registada no ChemSafe. Contém os dados necessários à autenticação e define o papel do utilizador, que determina as operações permitidas.

**Principais atributos:**

| Atributo | Tipo | Descrição |
|---|---|---|
| conta_ID | INT | Identificador único da conta (PK). |
| email | VARCHAR(254) | Endereço de email utilizado na autenticação (único). |
| password_hash | VARCHAR(255) | Hash da palavra-passe. |
| papel | ENUM | Papel da conta: `utilizador` ou `administrador`. |
| data_criacao | DATETIME | Data e hora de criação da conta. |

A palavra-passe nunca é armazenada em texto simples. O sistema utiliza hashing através da biblioteca bcryptjs.

Cada conta possui um perfil e pode criar várias listas pessoais. As contas com permissões administrativas podem também gerir locais, registos de armazenamento e dados de segurança.

### 3.2. Perfil

Guarda os dados de apresentação e as preferências de uma conta, separando-os da informação utilizada na autenticação.

| Atributo | Tipo | Descrição |
|---|---|---|
| perfil_ID | INT | Identificador único do perfil (PK). |
| conta_ID | INT | Conta a que pertence (FK e único). |
| nome_utilizador | VARCHAR(100) | Nome apresentado na aplicação. |
| avatar | VARCHAR(500) | Referência opcional para uma imagem de perfil. |
| idioma | VARCHAR(10) | Idioma selecionado: português, inglês ou espanhol. |

A relação entre Conta e Perfil é de 1:1. Cada perfil pertence exclusivamente a uma conta.

### 3.3. ProdutoQuimico

Representa uma substância química existente no catálogo. É a entidade central do modelo, uma vez que se relaciona com os perigos, FDS, incompatibilidades, armazenamento e listas pessoais.

| Atributo | Tipo | Descrição |
|---|---|---|
| produto_ID | INT | Identificador interno (PK). |
| nome_comum | VARCHAR(200) | Nome comum da substância. |
| nome_IUPAC | VARCHAR(255) | Designação segundo a nomenclatura IUPAC. |
| CAS | VARCHAR(30) | Número CAS, quando disponível (único). |
| pubchem_ID | INT | Identificador CID do PubChem (único). |
| formula_quimica | VARCHAR(100) | Fórmula molecular. |
| massa_molar | DECIMAL(12,6) | Massa molar da substância. |
| massa_volumica | DECIMAL(12,6) | Massa volúmica, quando disponível. |
| estado_fisico | ENUM | Estado físico: sólido, líquido ou gasoso. |
| ativo | TINYINT(1) | Indica se o produto está ativo no catálogo. |
| unidade_massa_volumica | VARCHAR(20) | Unidade da massa volúmica. |

O CAS e o identificador PubChem possuem restrições de unicidade quando preenchidos, evitando a duplicação de substâncias.

### 3.4. Lista

Representa uma lista pessoal de produtos químicos criada por uma conta.

| Atributo | Tipo | Descrição |
|---|---|---|
| lista_ID | INT | Identificador da lista (PK). |
| conta_ID | INT | Conta proprietária (FK). |
| nome | VARCHAR(150) | Nome da lista. |
| descricao | TEXT | Descrição opcional. |
| data_criacao | DATETIME | Data de criação. |
| cor | VARCHAR(20) | Cor escolhida para identificação visual. |

A combinação entre `conta_ID` e `nome` é única. Cada utilizador apenas pode consultar e modificar as suas próprias listas.

### 3.5. ListaProduto

Entidade associativa que concretiza a relação muitos-para-muitos entre Lista e ProdutoQuimico.

| Atributo | Tipo | Descrição |
|---|---|---|
| lista_ID | INT | Lista a que pertence (PK e FK). |
| produto_ID | INT | Produto associado (PK e FK). |
| data_adicao | DATETIME | Data em que o produto foi adicionado. |

A chave primária é composta por `lista_ID` e `produto_ID`, impedindo a repetição do mesmo produto na mesma lista.

### 3.6. Perigo

Representa uma classificação de perigo segundo o sistema GHS/CLP.

| Atributo | Tipo | Descrição |
|---|---|---|
| perigo_ID | INT | Identificador do perigo (PK). |
| codigo_H | VARCHAR(10) | Código da advertência de perigo (único). |
| classe_perigo | VARCHAR(150) | Classe de perigo. |
| categoria_perigo | VARCHAR(50) | Categoria dentro da classe. |
| pictograma_GHS | VARCHAR(100) | Pictograma associado. |
| palavra_sinal | VARCHAR(20) | Palavra-sinal: Perigo ou Atenção. |
| descricao | TEXT | Descrição do perigo. |

Esta entidade permite reutilizar classificações de perigo em diferentes substâncias.

### 3.7. ProdutoPerigo

Associa uma substância química a uma classificação de perigo, conservando informação sobre a origem e o contexto dessa classificação.

| Atributo | Tipo | Descrição |
|---|---|---|
| produtoPerigo_ID | BIGINT | Identificador da associação (PK). |
| produto_ID | INT | Produto classificado (FK). |
| perigo_ID | INT | Perigo associado (FK). |
| classe_perigo | VARCHAR(150) | Classe registada para a associação. |
| categoria_perigo | VARCHAR(50) | Categoria registada. |
| tipo_classificacao | VARCHAR(30) | Natureza ou origem da classificação. |
| fonte | VARCHAR(500) | Fonte documental da classificação. |
| ATP | VARCHAR(20) | Adaptação ao progresso técnico aplicável. |
| data_inicio | DATE | Início da aplicação da classificação. |
| data_fim | DATE | Fim da aplicação da classificação. |
| data_validacao | DATE | Data de validação. |
| estado_validacao | ENUM | Estado: por_verificar, validada ou rejeitada. |

A origem da classificação é importante porque os perigos podem depender da concentração, pureza, estado físico, fornecedor e enquadramento regulamentar.

### 3.8. LocalArmazenamento

Representa um espaço físico onde podem existir produtos químicos. Permite organizar os locais através de uma estrutura hierárquica.

| Atributo | Tipo | Descrição |
|---|---|---|
| local_ID | INT | Identificador do local (PK). |
| nome | VARCHAR(150) | Nome do local. |
| tipo_local | VARCHAR(100) | Tipo de espaço: laboratório, armário, prateleira, etc. |
| capacidade_maxima | DECIMAL(12,3) | Capacidade máxima. |
| unidade_capacidade | VARCHAR(30) | Unidade da capacidade. |
| temperatura_min | DECIMAL(8,2) | Temperatura mínima permitida ou indicada. |
| temperatura_max | DECIMAL(8,2) | Temperatura máxima permitida ou indicada. |
| descricao | TEXT | Descrição do local. |
| local_pai_ID | INT | Local hierarquicamente superior (FK autorreferenciada). |

A autorreferência permite representar estruturas como um laboratório que contém armários e estes, por sua vez, contêm prateleiras.

### 3.9. Armazenamento

Regista a presença de uma substância química num determinado local, incluindo a quantidade existente.

| Atributo | Tipo | Descrição |
|---|---|---|
| armazenamento_ID | INT | Identificador do registo (PK). |
| produto_ID | INT | Produto armazenado (FK). |
| local_ID | INT | Local onde se encontra (FK). |
| quantidade | DECIMAL | Quantidade registada. |
| unidade | VARCHAR | Unidade da quantidade. |
| validade | DATE | Data de validade, quando aplicável. |

Esta entidade permite consultar o inventário e identificar onde se encontra cada substância.

### 3.10. FichaSeguranca

Representa uma Ficha de Dados de Segurança associada a um produto químico.

| Atributo | Tipo | Descrição |
|---|---|---|
| ficha_ID | INT | Identificador da ficha (PK). |
| produto_ID | INT | Produto associado (FK). |
| âmbito_aplicacao | ENUM | Substância pura, solução, mistura ou não determinado. |
| concentracao | DECIMAL(10,4) | Concentração, quando aplicável. |
| unidade_concentracao | VARCHAR(30) | Unidade da concentração. |
| pureza | DECIMAL(8,4) | Pureza indicada em percentagem. |
| forma_apresentacao | VARCHAR(150) | Forma de apresentação do produto. |
| estado_validacao | ENUM | Por verificar, validada ou rejeitada. |
| url_fonte | VARCHAR(1000) | Endereço da fonte original. |
| data_consulta | DATE | Data de consulta da fonte. |
| observacoes_aplicabilidade | TEXT | Notas sobre a aplicabilidade da ficha. |
| validada_por | INT | Administrador responsável pela validação (FK). |
| data_validacao | DATETIME | Data e hora da validação. |
| observacoes_validacao | TEXT | Notas sobre a decisão de validação. |
| versao_anterior_ID | INT | Referência para uma versão anterior (FK). |

A identificação do âmbito de aplicação é essencial para evitar que uma FDS relativa a uma solução ou mistura seja interpretada como aplicável a uma substância pura.

A entidade permite ainda conservar o histórico de versões e o estado de validação de cada ficha.

### 3.11. Incompatibilidade

Representa uma relação documentada de incompatibilidade entre dois produtos químicos distintos.

| Atributo | Tipo | Descrição |
|---|---|---|
| incompatibilidade_ID | INT | Identificador do registo (PK). |
| produto_A_ID | INT | Primeiro produto envolvido (FK). |
| produto_B_ID | INT | Segundo produto envolvido (FK). |
| motivo | TEXT | Descrição da incompatibilidade. |
| fonte | VARCHAR(500) | Fonte da informação. |
| data_validacao | DATE | Data de validação, quando disponível. |
| classificacao_fonte | ENUM | incompatible, caution, compatible ou unknown. |
| ambito_produto_A | ENUM | Âmbito de aplicação do primeiro produto. |
| ambito_produto_B | ENUM | Âmbito de aplicação do segundo produto. |
| estado_validacao | ENUM | Por verificar, validada ou rejeitada. |

Cada incompatibilidade liga dois produtos diferentes. O mesmo par não pode ser registado duas vezes em ordem inversa.

A classificação representa a informação disponibilizada pela fonte documental, não uma avaliação química autónoma realizada pelo ChemSafe.

## 4. Entidades auxiliares

Para complementar as 11 entidades principais, o sistema possui sete entidades auxiliares.

| Entidade | Fonte / área | Responsabilidade |
|---|---|---|
| CandidatoPubChem | PubChem | Guardar substâncias pesquisadas até à decisão do administrador. |
| ProdutoNIST | NIST | Associar um produto à informação geral do NIST. |
| PropriedadeNIST | NIST | Registar propriedades adicionais, valores, unidades, fases e condições. |
| ProdutoSVHC | ECHA | Registar informação sobre substâncias que suscitam elevada preocupação. |
| ProdutoAutorizacao | ECHA | Registar informação sobre substâncias sujeitas a autorização. |
| ProdutoRestricao | ECHA | Registar informação sobre substâncias abrangidas por restrições. |
| ReferenciaArmazenamento | Documentação | Guardar referências documentais e recomendações associadas aos locais. |

Estas estruturas permitem separar a informação principal do catálogo dos dados complementares obtidos através de fontes externas.

Na versão atual, a gestão de candidatos PubChem e de referências de armazenamento encontra-se integrada no backend. As estruturas NIST e ECHA estão preparadas na base de dados, mas não são preenchidas pelas respetivas rotas.


## 5. Relações e cardinalidades

As principais relações do modelo são:

| Relação | Cardinalidade | Descrição |
|---|---|---|
| Conta – Perfil | 1:1 | Cada conta possui um perfil. |
| Conta – Lista | 1:N | Uma conta pode criar várias listas. |
| Lista – ProdutoQuimico | N:N | Uma lista pode conter vários produtos e um produto pode estar em várias listas. |
| ProdutoQuimico – ProdutoPerigo | 1:N | Um produto pode ter vários perigos associados. |
| Perigo – ProdutoPerigo | 1:N | Um perigo pode estar associado a vários produtos. |
| ProdutoQuimico – Armazenamento | 1:N | Um produto pode ter registos em diferentes locais. |
| LocalArmazenamento – Armazenamento | 1:N | Um local pode conter vários produtos. |
| ProdutoQuimico – FichaSeguranca | 1:N | Um produto pode ter várias FDS. |
| ProdutoQuimico – Incompatibilidade | 1:N | Um produto pode participar em várias incompatibilidades. |
| LocalArmazenamento – LocalArmazenamento | 1:N | Um local pode conter sublocais. |
| ProdutoQuimico – ProdutoNIST | 1:0..1 | Um produto pode ter um registo principal NIST. |
| ProdutoNIST – PropriedadeNIST | 1:N | Um registo NIST pode conter várias propriedades. |
| ProdutoQuimico – ProdutoSVHC | 1:N | Um produto pode ter vários registos SVHC. |
| ProdutoQuimico – ProdutoAutorizacao | 1:N | Um produto pode ter vários registos de autorização. |
| ProdutoQuimico – ProdutoRestricao | 1:N | Um produto pode ter vários registos de restrição. |
| LocalArmazenamento – ReferenciaArmazenamento | 1:N | Um local pode ter várias referências documentais. |

A relação entre `ProdutoQuimico` e `Incompatibilidade` é especial, porque a tabela contém duas chaves estrangeiras para a mesma entidade: uma para o produto A e outra para o produto B.

## 6. Integridade e restrições

O modelo utiliza:
- Chaves primárias para identificar os registos;
- Chaves estrangeiras para garantir relações válidas;
- Restrições de unicidade para evitar duplicações;
- Restrições de domínio para limitar valores;
- Triggers para validar determinadas regras adicionais.

A estrutura de armazenamento impede quantidades negativas e a estrutura de locais inclui uma verificação das temperaturas mínima e máxima.

A tabela `ListaProduto` utiliza uma chave primária composta, evitando que o mesmo produto seja adicionado repetidamente à mesma lista.

A tabela `Incompatibilidade` deve manter apenas uma representação de cada par de produtos, independentemente da ordem.


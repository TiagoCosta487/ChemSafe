# **Descrição das entidades do sistema**

*Cada entidade seguinte será representada por uma tabela com 2 colunas, uma destas respectiva aos atributos 
e a outra a uma pequena descrição dos mesmos. Posteriormente, serão referidas as relações de cardinalidade entre as diferentes entidades*

# Tabela global das entidades
| Entidade | Finalidade |
| :---|:---|
|**Conta**|Gerir a autenticação, as permissões e dados de acesso dos utilizadores|
|**Perfil**|Armazenar as informações de identificação e personalização dos utilizadores|
|**ProdutoQuimico**|Armazenar os produtos da biblioteca geral|
|**Lista**|Registar listas que o utilizador consegue criar, com respectivo nome e descrição|
|**ListaProduto**| Associar os produtos da biblioteca às listas pessoais |
|**Perigo**|Catálogo de classificações de perigo (GHS/CLP), com código H, classe e categoria|
|**ProdutoPerigo**|Associar cada substância química às classificações de perigo atribuídas|
|**LocalArmazenamento**|Representar e organizar os espaços físicos destinados ao armazenamento de produtos químicos|
|**Armazenamento**|Registar a quantidade de cada substância armazenada em cada local|
|**FichaSeguranca**|Registar as fichas de segurança de cada substância, por fornecedor, versão e idioma|
|**Incompatibilidade**|Registar incompatibilidades entre substâncias, com fonte documental e estado de validação|

Resumo global das entidades existentes no programa ChemSafe.


## Decisões importantes a tomar em relação ao trabalho
Questão dos produtos quimicos e compostos comerciais:
- SOMENTE se vai trabalhar com substâncias puras (isto é, qualquer composto com composição fixa e bem definida, incluindo elementos isolados como carbono e oxigenio e compostos quimicos como dióxido de carbono e afins
- NÃO estão incluidas misturas como ar, lixívia, ou 'etanol a 70/75%'

- Inventário partilhado: como o inventário é partilhado, convém definir quem pode alterar as quantidades e os locais de armazenamento. Se todos os utilizadores puderem fazê-lo, ponderaria registar quem efetuou cada alteração. Não é obrigatório complicar já o modelo com um histórico de movimentos, mas é uma decisão funcional que deves documentar.

## 1. Conta
Esta entidade inclui a autenticação e entrada a utilizadores comuns e administradores do programa.

| Atributos | Descrição |
| :--- | :--- |
| **conta_ID** | Identificador único da conta (PK) |
| **email** |  Endereço de correio eletrónico do utilizador  |
| **password_hash** |  Hash da palavra passe |
| **papel** |  Define se utilizador é comum ou administrador  |
| **data_criacao**| Data à qual a conta foi criada |

Atributos email e conta_ID devem ser UNIQUE e NOT NULL (duas contas NÃO podem estar associadas a um mesmo email)
Atributo papel terá valores fixos de 'utilizador' e 'administrador'


## 2. Perfil
Esta entidade diz respeito a dados de identificação e personalização que um utilizador possa fazer ao seu perfil, após este já ter criado conta na aplicação.

| Atributos | Descrição |
| :--- | :--- |
| **perfil_ID** | Identificador único do perfil (PK) |
| **conta_ID** | Identificador único da conta associada (FK) |
| **nome_utilizador** |  Nome apresentado no programa |
| **avatar** | Avatar do perfil (opcional) |
|  **idioma** | Preferência de idioma para a interface |

Aqui existe uma relação de 1:1 entre conta e perfil, à qual uma conta está associada obrigatoriamente a um único perfil. Atributo conta_ID será UNIQUE, garantindo a cardinalidade Conta-Perfil de 1:1.
Atributo idioma terá diversos valores fixos como 'pt', 'en', 'es', etc.


## 3. ProdutoQuímico
Informações gerais sobre as demais substancias químicas (elementos e compostos, naturais ou sintéticos), com composição química fixa e bem definida.

| Atributos | Descrição |
| :--- | :--- |
| **produto_ID** | Identificador único do composto (PK) |
| **nome_comum** | Nome comum do composto |
| **nome_IUPAC** | Nome do composto segundo a nomenclatura IUPAC |
| **CAS** | Número de registo CAS, quando disponível |
| **pubchem_ID**| Identificador do PubChem |
| **formula_quimica**| Fórmula molecular |
| **massa_molar** | Massa molar, em g/mol |
| **massa_volumica** | Densidade do composto, em g/cm^3 |
| **estado_fisico** | Estado físico à temperatura ambiente |
|**ativo**| Indica se o produto está atualmente disponível na biblioteca geral|

Atributo CAS é UNIQUE, mas pode ser NULL. Atributo nome_comum NOT NULL.
O valor da massa volúmica é dado a 20ºC e P = 1 atm (condições ambiente), valor pode ser NULL.

   DADOS ESTES VISTO NO PUBCHEM: https://pubchem.ncbi.nlm.nih.gov/docs/pug-rest (key com limitações) 
   
   Ou então no NIST: https://webbook.nist.gov/index.html.en-us.en

Atributo estado_fisico pode ser 'solido', 'liquido' ou 'gasoso', somente estes tres


## 4. Lista
Permitir criação de listas personalizadas com possível descrição.

| Atributos | Descrição |
| :--- | :--- |
| **lista_ID**| Identificador único da lista (PK)|
| **conta_ID**| Identificador único da conta (FK)|
| **nome**| Nome da lista criada|
|**descricao**| Descrição da lista criada|
|**data_criacao**| Data de criação da lista|

Aqui existe uma relação de 1:N entre conta e lista: uma conta pode ter várias listas e cada lista pertence obrigatoriamente a uma única conta.
O par (conta_ID, nome) será UNIQUE: o mesmo utilizador não pode ter duas listas com o mesmo nome, mas utilizadores diferentes podem usar o mesmo nome.
Ao eliminar uma lista, são removidas as respetivas associações em ListaProduto.


## 5. ListaProduto
Permite a atribuição de compostos químicos às listas criadas, ou a remoção destes

| Atributos | Descrição |
| :--- | :--- |
| **lista_ID**| Identificador único da lista (PK, FK)|
| **produto_ID**| Identificador único do produto (PK, FK)|
| **data_adicao**| Data de adição do composto à lista|

A chave primária é composta pelo conjunto lista_ID e produto_ID (ambas chaves estrangeiras), pelo que um composto só pode constar uma vez na mesma lista. O mesmo composto pode, no entanto, constar em várias listas, e uma lista pode conter vários compostos.

## 6. Perigo
Informações sobre possíveis perigos associados aos diferentes compostos químicos. Daqui é importante se perceber que: O perigo é um catálogo, a tabela seguinte deste não guarda 'os perigos dum composto', mas sim guarda uma lista de todos os tipos de perigo que existem no sistema GHS/CLP (regulamentação europeia). A descrição deste perigo será feita:
  - **Classe de perigo**: o tipo geral deste (ex: Líquidos inflamáveis, corrosão cutânea, etc.)
  - **Categoria**: a gravidade dentro da classe. quanto menor o número, mais grave será o perigo
  - **Código H e frase H**: o código oficial e texto que aparece na ficha de segurança (ex: H225 = 'Líquido e vapor facilmente inflamáveis)

| Atributos | Descrição |
| :--- | :--- |
| **perigo_ID** | Identificador único do possível perigo (PK) |
| **codigo_H** | Código H oficial (ex: H225) (UNIQUE) |
| **classe_perigo** | Classe de perigo |
| **categoria_perigo** | Categoria associada (tipo VARCHAR) |
| **pictograma_GHS** | Referência ao pictograma aplicável |
|**palavra_sinal**| Palavra associada (Perigo ou Atenção) |
| **descricao** | Frase H associada na ficha de segurança |

Ideia de se propor uma tabela intermédia chamada ProdutoPerigo, dado que um produto pode estar associado a várias classificações de perigo e uma classificação a vários produtos (relação esta N:M)

Daqui basta escolher uns 15-25 codigos H comuns, escolher alguns produtos, associá-los e testar. 

## 7. ProdutoPerigo
Representa a associação entre um produto químico e os perigos que lhe estão atribuídos (relação N:M)
|Atributo|	Descrição|
|:---|:---|
|**produto_ID**|	Identificador do produto químico associado (FK)|
|**perigo_ID**|	Identificador da classificação de perigo associada (FK)|
|**fonte**|	Referência documental que sustenta a classificação|
|**data_validacao**|	Data em que a classificação foi validada|

Aqui a chave primária é composta pelo conjunto do produto_ID e do perigo_ID, ambas estas chaves estrangeiras (produto_ID + perigo_ID será uma chave primária composta). Só pode existir uma associação do mesmo perigo ao mesmo produto


## 8. LocalArmazenamento
Especificidade no armazenamento de compostos químicos, incluindo local e temperaturas de armazenamento.

| Atributos | Descrição |
| :--- | :--- |
| **local_ID** | Identificador único do local (PK) |
| **nome** | Nome do local de armazenamento |
| **tipo_local** | Armazém, sala, armário, hotte, etc. |
| **capacidade_maxima** | Capacidade máxima definida de armazenamento composto |
|**temperatura_min**| Valor mínimo de temperatura recomendada para o armazenamento |
|**temperatura_max**| Valor máximo de temperatura recomendada para o armazenamento |
| **descricao** | Informação adicional sobre o composto |
| **local_pai_ID** | Referência a um local/ambiente superior, opcional (FK) |

O atributo local_pai_ID permite criar uma hierarquia (de locais neste caso), por exemplo um armazem que se divide em duas salas diferentes (ou requisitos ambientes associados a ambientes/locais especificos). Este possui CHECK (local_pai_ID <> local_ID), para um local não ser pai dele proprio.


## 9. Armazenamento
Esta entidade faz a ligação entre as entidade ProdutoQuimico e LocalArmazenamento, à qual representa a relação N:M entre estas (produtos quimicos e locais de armazenamento)

|Atributo|	Descrição|
| :--- |:---|
|**armazenamento_ID**|	Identificador único (PK)|
|**produto_ID**|	Produto armazenado (FK)|
|**local_ID**	|Local onde se encontra (FK)|
|**quantidade**|	Quantidade registada|
|**unidade**|	Unidade de quantidade|
|**data_registo**|	Data do registo|
|**data_validade**| Data da validade do registo |

Atributo quantidade deve ter um CHECK de ser >= 0

## 10. FichaSeguranca
Ficha de segurança associada a cada composto químico conhecido.

|Atributo|	Descrição|
| :--- | :--- |
|**ficha_ID**|	Identificador único (PK)|
|**produto_ID**|	Produto associado (FK)|
|**versao**|	Versão da ficha|
|**data_emissao**| Data da emissão da ficha de segurança |
|**data_revisao**|	Data da última revisão|
|**idioma**	|Idioma da ficha|
|**fornecedor**|	Entidade responsável pela ficha|
|**documento**|	Localização do ficheiro|

Aqui a relação será 1:N, um único produto quimico pode possuir diferentes fichas de seguranças vindas de diferentes fornecedores. Deve haver um CHECK (data_revisao >= data_emissao)


## 11. Incompatibilidade
Informações relativas a incompatibilidades entre agentes químicos diferentes.

|Atributo|	Descrição|
| :--- | :--- |
|**incompatibilidade_ID**|	Identificador único (PK)|
|**produto_A_ID**	|Primeiro produto associado (FK)|
|**produto_B_ID**	|Segundo produto associado (FK)|
|**motivo**	|Justificação documental da incompatibilidade|
|**fonte**	|Referência documental que sustenta o registo|
|**data_validacao**	|Data da validação do registo|

Estas regras de compatibilidade devem exigir real documentação e não dedução de regras sem lógica. Aspeto a considerar para esta entidade:
- Impedir a duplicação de compostos (produto_A_ID tem de ser obrigatoriamente diferente de produto_B_ID).
Dica de implementação em SQL: Como a relação é não-direcional (se A for incompatível com B, B também é incompatível com A), deves garantir na aplicação ou via trigger/check que o par (A, B) é normalizado (ex: guardar sempre com produto_A_ID < produto_B_ID por ID) para evitar duplicados invertidos na base de dados.


## Tabela da unicidade e nulidade para cada entidade e atributo
| Entidade | CHAVE PRIMÁRIA (PK) |UNIQUE | NOT NULL | Pode ser NULL |
| :---|:---|:---|:---|:---|
|**Conta**|	conta_ID | email|	email, password_hash, papel, data_criacao	| -|
|**Perfil**| perfil_ID |	conta_ID (garante a 1:1)|	conta_ID, nome_utilizador, idioma|	avatar|
|**ProdutoQuimico**|	produto_ID | CAS, pubchem_ID|	nome_comum, formula_quimica, massa_molar, estado_fisico|	nome_IUPAC, CAS, pubchem_CID, massa_volumica|
|**Lista**| lista_ID | (conta_ID, nome) (composta) | conta_ID, nome, data_criacao | descricao |
| **ListaProduto**| (lista_ID, produto_ID) (composta) | (garantido pela PK composta) | lista_ID, produto_ID, data_adicao | - |
|**Perigo**|	perigo_ID | codigo_H	|codigo_H, classe_perigo, categoria_perigo, descricao	|pictograma_GHS, palavra_sinal|
|**ProdutoPerigo**|	(produto_ID, perigo_ID) (composta) | (garantido pela PK composta)|	produto_ID, perigo_ID| fonte, data_validacao	|
|**LocalArmazenamento**| local_ID|	nome|	nome, tipo_local	|local_pai_ID, capacidade_maxima, temperatura_min, temperatura_max, descricao|
|**Armazenamento**|	armazenamento_ID| (produto_ID, local_ID)|	produto_ID, local_ID, quantidade, unidade, data_registo	|data_validade|
|**FichaSeguranca**|ficha_ID|	produto_ID, fornecedor, versao, idioma|	produto_ID, versao, fornecedor, idioma, documento, data_emissao|	data_revisao|
|**Incompatibilidade**| incompatibilidade_ID| produto_A_ID, produto_B_ID|	produto_A_ID, produto_B_ID, motivo, fonte, data_validacao|	- |




# Relações de cardinalidade entre as entidades 
| Relação | Cardinalidade | A -> B | B -> A |
| :---|:---|:---|:---|
| Conta - Perfil | 1:1 | 1..1 | 1.. 1|
| Conta - Lista |1:N | 0..N | 1..1 |
| Lista - ListaProduto| 1:N| 0..N | 1..1 |
| ListaProduto - ProdutoQuimico | N:1 | 1..1 | 0..N |
| Lista - ProdutoQuimico | N:M | 0..N | 0..N |
|Perigo — ProdutoPerigo|	1:N| 0..N	|1..1|
|ProdutoQuimico — ProdutoPerigo|	1:N| 0..N	|1..1|
| ProdutoQuimico - Perigo | N:M | 0..N | 0..N |
|ProdutoQuimico — Armazenamento|	1:N| 0..N | 1..1|
|LocalArmazenamento — Armazenamento|	1:N| 0..N | 1..1|
|ProdutoQuimico - LocalArmazenamento | N:M | 0..N|	0..N	|
|ProdutoQuimico — FichaSeguranca|	1:N| 0..N | 1..1|
|ProdutoQuimico — Incompatibilidade (A)|	1:N| 0..N | 1..1|
|ProdutoQuimico — Incompatibilidade (B)|	1:N| 0..N | 1..1|
| ProdutoQuimico - ProdutoQuimico | N:M | 0..N | 0..N |
| LocalArmazenamento (pai) - LocalArmazenamento (filho) | 1:N | 0..N | 0..1|

As relações N:M enumeradas podem ser resolvidas a partir de entidades intermediárias, como o ProdutoPerigo, Armazenamento e Incompatibilidade.

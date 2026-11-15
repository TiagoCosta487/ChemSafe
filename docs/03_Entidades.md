# **Descrição das entidades do sistema**

## Diferentes entidades do ChemSafe
Entidades consideradas para o programa ChemSafe são conta (permissão do utilizador de aceder ao sistema), produto químico (demais caraterísticas dum composto químico),
perigo, local de armazenamento, ficha de segurança e incompatibilidade.

Cada entidade seguinte será representada por uma tabela com 2 colunas, uma destas respectiva aos atributos 
e a outra a uma pequena descrição dos mesmos

### 1. Conta
Esta entidade conta inclui a autenticação e entrada a utilizadores comuns e administradores do programa.

| Atributos | Descrição |
| :--- | :--- |
| **conta_ID** | Identificador único da conta (PK) |
| **email** |  Endereço de correio eletrónico do utilizador  |
| **password_hash** |  Hash da palavra passe |
| **papel** |  Define se utilizador é comum ou administrador  |
|  **idioma** | Preferência de idioma para a interface |


### 2. Perfil
Esta entidade diz respeito a possíveis mudanças que um utilizador possa fazer ao seu perfil, após este já ter criado conta na aplicação.

| Atributos | Descrição |
| :--- | :--- |
| **perfil_ID** | Identificador único do perfil (PK) |
| **conta_ID** | Identificador único da conta associada (FK) |
| **nome_utilizador** |  Nome apresentado no programa |
| **avatar** | Avatar do perfil (opcional) |

Aqui existe uma relação de 1:1 entre conta e perfil, à qual uma conta está associada a obrigatoriamente a um único perfil.


### 3. ProdutoQuímico
Informações gerais sobre os demais compostos químicos existentes na Natureza.

| Atributos | Descrição |
| :--- | :--- |
| **produto_ID** | Identificador único do composto (PK) |
| **nome_comum** | Nome comum do composto |
| **nome_IUPAC** | Nome do elemento segundo a nomenclatura IUPAC |
| **CAS** | Número de registo CAS, quando disponível |
| **formula_quimica**| Fórmula molecular |
| **massa_molar** | Massa molar, em g/mol |
| **massa_volumica** | Densidade do composto, em g/cm^3 |
| **estado_fisico** | Estado físico às condições de armazenamento |

O valor da massa volúmica para cada composto poderia não existir para certos compostos, à qual o valor também poderia depender das condiçoes armazenamento composto --> ver se se coloca ou não

   DADOS ESTES VISTO NO PUBCHEM: https://pubchem.ncbi.nlm.nih.gov/docs/pug-rest (key com limitações) 
   
   Ou então no NIST: https://webbook.nist.gov/index.html.en-us.en


### 4. Perigo
Informações sobre possíveis perigos associados aos diferentes compostos químicos.

| Atributos | Descrição |
| :--- | :--- |
| **perigo_ID** | Identificador único do possível perigo (PK) |
| **designacao** | Designação da categoria de perigo |
| **classe_perigo** | Classe de perigo |
| **categoria_perigo** | Categoria associada |
| **pictograma_GHS** | Referência ao pictograma aplicável |
| **descricao** | Informação adicional e descrição do perigo |

Ideia de se propor uma tabela intermédia chamada ProdutoPerigo, dado que um produto pode estar associado a várias classificações de perigo e uma classificação a vários produtos (relação esta N:M)



### 5. ProdutoPerigo
(...)



### 6. LocalArmazenamento
Especificidade no armazenamento de compostos químicos, incluindo local e temperaturas de armazenamento.

| Atributos | Descrição |
| :--- | :--- |
| **local_ID** | Identificador único do local (PK) |
| **nome** | Nome do local de armazenamento |
| **tipo_local** | Armazém, sala, armário, hotte, etc. |
| **capacidade** | Capacidade máxima definida de armazenamento composto |
| **descricao** | Informação adicional sobre o composto |
| **local_pai_ID** | Referência a um local/ambiente superior, opcional (FK) |

O atributo local_pai_ID permite criar uma hierarquia (de locais neste caso), por exemplo um armazem que se divide em duas salas diferentes (ou requisitos ambientes associados a ambientes/locais especificos)


### 7. Armazenamento
Esta entidade faz a ligação entre as entidade ProdutoQuimico e LocalArmazenamento, à qual representa a relação N:N entre estas (produtos quimicos e locais de armazenamento)

|Atributo|	Descrição|
| :--- |:---|
|armazenamento_ID|	Identificador único (PK)|
|produto_ID|	Produto armazenado (FK)|
|local_ID	|Local onde se encontra (FK)|
|quantidade|	Quantidade registada|
|unidade|	Unidade de quantidade|
|data_registo|	Data do registo|




### 8. FichaSeguranca
Ficha de segurança associada a cada composto químico conhecido.

|Atributo|	Descrição|
| :--- | :--- |
|**ficha_ID**|	Identificador único (PK)|
|**produto_ID**|	Produto associado (FK)|
|**versao**|	Versão da ficha|
|**data_revisao**|	Data da última revisão|
|**idioma**	|Idioma da ficha|
|**fornecedor**|	Entidade responsável pela ficha|
|**documento**|	Localização do ficheiro|
|**fonte**	|Origem da documentação|

Aqui a relação não é necessariamente 1:1 (um composto associado a uma só ficha), dado que um produto quimico comercial pode ter diversas fichas de segurança consoante fornecedor, etc. Logo relação será 1:N


### 9. Incompatibilidade
Informações relativas a incompatibilidades entre agentes químicos diferentes.

|Atributo|	Descrição|
| :--- | :--- |
|**incompatibilidade_ID**|	Identificador único (PK)|
|**produto_A_ID**	|Primeiro produto associado (FK)|
|**produto_B_ID**	|Segundo produto associado (FK)|
|**motivo**	|Justificação documental da incompatibilidade|
|**fonte**	|Referência documental que sustenta o registo|
|**data_validacao**	|Data da validação do registo|

Estas regras de compatibilidade devem exigir real documentação e não dedução de regras sem lógica.



## Tabela global das diferentes entidades com respectivos atributos e breve descrição
| Entidade | Atributos | Descrição |
| :---|:---|:---|
|**Conta**|||
|**Perfil**|||
|**ProdutoQuimico**|||
|**Perigo**|||
|**ProdutoPerigo**|||
|**LocalArmazenamento**|||
|**Armazenamento**|||
|**FichaSeguranca**|||
|**Incompatibilidade**|||

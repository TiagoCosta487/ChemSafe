# **Descrição das entidades do sistema**

*Cada entidade seguinte será representada por uma tabela com 2 colunas, uma destas respectiva aos atributos 
e a outra a uma pequena descrição dos mesmos. Posteriormente, serão referidas as relações de cardinalidade entre as diferentes entidades*

## Decisões importantes a tomar em relação ao trabalho
1. Conta e Perfil: manter as duas entidades?
Separar autenticação de personalização é uma decisão válida. Garante apenas a relação 1:1 através de uma restrição UNIQUE.

2. ProdutoQuimico: substâncias puras ou produtos comerciais?
Tens de definir se o sistema pretende gerir substâncias químicas individuais, produtos comerciais ou ambos. Isto afeta a associação às fichas de segurança e classificações GHS.

3. ProdutoPerigo: chave primária composta?
A combinação produto_ID + perigo_ID é suficiente para identificar cada associação, desde que só exista uma classificação daquele tipo por produto.

4. Incompatibilidade: apenas registos validados?
Podes permitir que sejam introduzidas sugestões, mas apenas as incompatibilidades sustentadas por documentação e validadas devem ser utilizadas como informação confirmada pelo sistema.



## 1. Conta
Esta entidade conta inclui a autenticação e entrada a utilizadores comuns e administradores do programa.

| Atributos | Descrição |
| :--- | :--- |
| **conta_ID** | Identificador único da conta (PK) |
| **email** |  Endereço de correio eletrónico do utilizador  |
| **password_hash** |  Hash da palavra passe |
| **papel** |  Define se utilizador é comum ou administrador  |
|  **idioma** | Preferência de idioma para a interface |


## 2. Perfil
Esta entidade diz respeito a possíveis mudanças que um utilizador possa fazer ao seu perfil, após este já ter criado conta na aplicação.

| Atributos | Descrição |
| :--- | :--- |
| **perfil_ID** | Identificador único do perfil (PK) |
| **conta_ID** | Identificador único da conta associada (FK) |
| **nome_utilizador** |  Nome apresentado no programa |
| **avatar** | Avatar do perfil (opcional) |

Aqui existe uma relação de 1:1 entre conta e perfil, à qual uma conta está associada a obrigatoriamente a um único perfil.


## 3. ProdutoQuímico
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


## 4. Perigo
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



## 5. ProdutoPerigo
Representa a associação entre um produto químico e os perigos que lhe estão atribuídos (relação N:M)
|Atributo|	Descrição|
|:---|:---|
|**produto_ID**|	Identificador do produto químico associado (FK)|
|**perigo_ID**|	Identificador da classificação de perigo associada (FK)|
|**palavra_sinal**|	Indica a palavra de advertência aplicável, como Perigo ou Atenção|
|**fonte**|	Referência documental que sustenta a classificação|
|**data_validacao**|	Data em que a classificação foi validada|

Aqui a chave primária é composta pelo conjunto do produto_ID e do perigo_ID, ambas estas chaves estrangeiras (produto_ID + perigo_ID será uma chave primária composta)


## 6. LocalArmazenamento
Especificidade no armazenamento de compostos químicos, incluindo local e temperaturas de armazenamento.

| Atributos | Descrição |
| :--- | :--- |
| **local_ID** | Identificador único do local (PK) |
| **nome** | Nome do local de armazenamento |
| **tipo_local** | Armazém, sala, armário, hotte, etc. |
| **capacidade_maxima** | Capacidade máxima definida de armazenamento composto |
| **descricao** | Informação adicional sobre o composto |
| **local_pai_ID** | Referência a um local/ambiente superior, opcional (FK) |

O atributo local_pai_ID permite criar uma hierarquia (de locais neste caso), por exemplo um armazem que se divide em duas salas diferentes (ou requisitos ambientes associados a ambientes/locais especificos)


## 7. Armazenamento
Esta entidade faz a ligação entre as entidade ProdutoQuimico e LocalArmazenamento, à qual representa a relação N:M entre estas (produtos quimicos e locais de armazenamento)

|Atributo|	Descrição|
| :--- |:---|
|armazenamento_ID|	Identificador único (PK)|
|produto_ID|	Produto armazenado (FK)|
|local_ID	|Local onde se encontra (FK)|
|quantidade|	Quantidade registada|
|unidade|	Unidade de quantidade|
|data_registo|	Data do registo|



## 8. FichaSeguranca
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
|**fonte**	|Origem da documentação|

Aqui a relação não é necessariamente 1:1 (um composto associado a uma só ficha), dado que um produto quimico comercial pode ter diversas fichas de segurança consoante fornecedor, etc. Logo relação será 1:N


## 9. Incompatibilidade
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
- Impedir a duplicação de compostos (produto_A_ID tem de ser obrigatoriamente diferente de produto_B_ID)




# Tabela global das entidades
| Entidade | Finalidade |
| :---|:---|
|**Conta**|Gerir a autenticação, permissões e dados de acesso dos utilizadores|
|**Perfil**|Armazenar as informações de identificação e personalização dos utilizadores|
|**ProdutoQuimico**|Registar os produtos químicos e as respetivas propriedades de identificação e caracterização|
|**Perigo**|Definir as classificações de perigo utilizadas na caracterização dos produtos químicos|
|**ProdutoPerigo**|Associar os produtos químicos às respetivas classificações de perigo|
|**LocalArmazenamento**|Representar e organizar os espaços físicos destinados ao armazenamento de produtos químicos|
|**Armazenamento**|Registar os produtos armazenados, respetivas quantidades e localizações|
|**FichaSeguranca**|Gerir as fichas de segurança associadas aos diferentes produtos químicos|
|**Incompatibilidade**|Registar incompatibilidades documentadas entre diferentes produtos químicos|
Resumo global das entidades existentes no ChemSafe.

# Relações de cardinalidade entre as entidades 
| Relação | Cardinalidade |
| :---|:---|
| Conta - Perfil | 1:1 |
|ProdutoQuimico — ProdutoPerigo|	1:N|
|Perigo — ProdutoPerigo|	1:N|
|ProdutoQuimico — Armazenamento|	1:N|
|LocalArmazenamento — Armazenamento|	1:N|
|ProdutoQuimico — FichaSeguranca|	1:N|
|ProdutoQuimico — Incompatibilidade|	1:N|
| ProdutoQuimico - Perigo | N:M |
|ProdutoQuimico - LocalArmazenamento | N:M |

As relações N:M enumeradas podem ser resolvidas a partir de entidades intermediárias, como o ProdutoPerigo e Armazenamento.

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





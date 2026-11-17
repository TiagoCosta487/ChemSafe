# Diagrama de classes
É mais abrangente do ponto de vista da modelação de um sistema orientado a objetos.

Pode representar:
- Classes e respetivos atributos.
- Métodos e operações.
- Relações entre classes.
- Herança, associação, agregação e composição.
- Multiplicidades (que são semelhantes às cardinalidades).


<img width="1297" height="727" alt="image" src="https://github.com/user-attachments/assets/6991c903-1495-4c2d-be67-1faa69c0a9d5" />



## Observações
O diagrama apresenta uma notação híbrida, que combina elementos de UML com elementos do modelo relacional. As classes incluem chaves estrangeiras (conta_ID, produto_ID, lista_ID, entre outras) e as respetivas marcações PK/FK, informação que, num diagrama de classes, é normalmente dispensável, uma vez que as associações já exprimem as dependências entre classes. A sua manutenção é adequada se o diagrama servir de base direta à implementação em SQL; caso contrário, a sua remoção contribuiria para uma representação mais simples e mais próxima de uma abordagem orientada a objetos.

As classes ListaProduto e ProdutoPerigo são identificadas na nota como classes de associação, mas estão representadas como classes comuns, ligadas às classes de origem por duas associações do tipo 1—0..*. Esta decomposição é equivalente do ponto de vista do modelo de dados, embora, em UML estrito, uma classe de associação seja ligada por uma linha tracejada à associação N:M que qualifica. A classe Armazenamento desempenha uma função análoga entre ProdutoQuimico e LocalArmazenamento, mas não é referida na nota, pelo que o tratamento das três classes de ligação não é uniforme.

As multiplicidades por si só não traduzem algumas restrições de integridade. Na classe Incompatibilidade, o modelo não impede que produto_A_ID e produto_B_ID correspondam ao mesmo produto, nem que o par (A, B) seja registado em duplicado como (B, A). Caso estas situações devam ser excluídas, a regra deve ser explicitada no diagrama (por exemplo, através de uma nota de restrição) ou nos requisitos de integridade. Na associação recursiva de LocalArmazenamento, a ausência de nomes de papéis (por exemplo, «pai» e «sub-locais») torna ambígua a leitura das multiplicidades 0..1 e 0..*.

Verifica-se ainda falta de uniformidade na especificação dos tipos e das restrições. Surgem tipos indefinidos ou alternativos, como String / Enum, File / String, Object e List, devendo ser atribuído a cada atributo ou método um único tipo concreto. As restrições (UNIQUE, NOT NULL, NULL) são indicadas entre parênteses, sem critério fixo de formato ou de aplicação, sendo recomendável a adoção de uma convenção única. Por último, o método atualizarLocal() existe em LocalArmazenamento e em Armazenamento com significados distintos, o que pode originar ambiguidade na interpretação do diagrama.


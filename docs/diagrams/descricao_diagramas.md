## Diagrama de classes

O diagrama de classes representa a estrutura estática do ChemSafe, com 18 classes que correspondem às tabelas da base de dados: as 11 principais e as 7 auxiliares de integração com o PubChem, o NIST e a ECHA. Cada classe indica os atributos, com o respetivo tipo e a opcionalidade ([0..1]), e as operações associadas. As classes associativas (ListaProduto, ProdutoPerigo e Armazenamento) estão identificadas com o estereótipo «associativa». As associações incluem as multiplicidades e, quando necessário, o papel de cada extremo, como «produto A» e «produto B» em Incompatibilidade, «pai» e «filhos» na hierarquia de LocalArmazenamento, «decide (admin)» e «origina» em CandidatoPubChem.


## Diagrama entidade-relacionamento

O diagrama E-R representa o modelo de dados principal do ChemSafe, constituído por 11 entidades. Cada entidade indica os atributos, os tipos de dados e as chaves (primária, estrangeira e de unicidade). As relações usam a notação Crow's Foot, com as cardinalidades definidas no documento 03. As entidades associativas (ListaProduto, ProdutoPerigo, Armazenamento e Incompatibilidade) estão destacadas a amarelo. Inclui ainda a relação hierárquica de LocalArmazenamento e as duas ligações de Incompatibilidade a ProdutoQuimico (produto A e produto B). As tabelas auxiliares não são representadas.

## Diagrama de entradas e saídas

O diagrama apresenta o ChemSafe como um sistema único, ao qual chegam as entradas e do qual saem as saídas. As entradas estão agrupadas por origem: utilizador, administrador, fontes documentais e fontes externas (PubChem, NIST e ECHA). As saídas estão agrupadas por destino: utilizador, administrador, ou ambos. A designação «Utilizador» inclui o utilizador comum e o administrador.

## Diagrama de casos de uso

O diagrama representa os 14 casos de uso do sistema e os dois atores, Administrador e Utilizador comum. Os casos de uso UC01–UC06 (conta, sessão, perfil, catálogo, listas e inventário) são comuns aos dois atores. Os casos UC07–UC14 (armazenamento, contas, produtos, perigos, fichas de segurança, incompatibilidades, locais e fontes externas) são exclusivos do Administrador. O Administrador realiza ainda todas as funcionalidades comuns.

## Diagrama da base de dados

O diagrama representa o esquema físico da base de dados, com as 18 tabelas implementadas em MySQL: 11 principais (a azul, com as associativas a amarelo) e 7 auxiliares (a verde), destinadas à integração de dados do PubChem, do NIST e da ECHA e às referências de armazenamento. Cada tabela indica atributos, tipos de dados e restrições de chave e unicidade, e as relações usam a notação Crow's Foot.
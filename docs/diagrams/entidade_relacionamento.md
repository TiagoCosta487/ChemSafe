[ChemSafe_ER_Interativo.drawio](https://github.com/user-attachments/files/34927515/ChemSafe_ER_Interativo.drawio)[ChemSafe_ER_Interativo.drawio](https://github.com/user-attachments/files/34927497/ChemSafe_ER_Interativo.drawio)
# Diagrama Entidade-Relacionamento

<img width="1307" height="610" alt="image" src="https://github.com/user-attachments/assets/d80a6a95-fb2a-4f95-ad2e-d3f4f7206304" />

<img width="1241" height="702" alt="image" src="https://github.com/user-attachments/assets/3314763b-8ae1-4c19-8e09-f55bfd745ae9" />


## Observações
O modelo de dados do ChemSafe organiza-se em torno de uma ideia simples: saber que substâncias químicas existem, que perigos apresentam, onde estão guardadas e que cuidados exigem. Para isso, as nove entidades dividem-se em três blocos que se ligam entre si.

*1. Os utilizadores*
Tudo começa na Conta, que guarda os dados de acesso: o email, a palavra-passe (sob a forma de hash), o papel (utilizador comum ou administrador) e a data de criação. A cada conta corresponde exatamente um Perfil, onde o utilizador define o nome apresentado, um avatar opcional e o idioma da interface. A relação é de 1:1: nenhuma conta existe sem perfil e nenhum perfil existe sem conta. Este bloco funciona de forma autónoma e serve apenas para identificar quem utiliza o sistema.

*2. O coração do modelo: o produto químico*
No centro do diagrama está o ProdutoQuimico, a entidade a que quase todas as outras se ligam. Representa uma substância pura, com composição fixa e bem definida, e regista o nome comum, o nome IUPAC, o número CAS, o identificador do PubChem, a fórmula, a massa molar, a massa volúmica e o estado físico.

A partir dele, o modelo responde a quatro perguntas:
- Que perigos tem? Os perigos existem num catálogo à parte, a entidade Perigo, que reúne as classificações GHS/CLP (código H, classe, categoria, pictograma e palavra-sinal). Como um produto pode ter vários perigos e um perigo aplica-se a vários produtos, a relação é de N:M. Resolve-se com a entidade ProdutoPerigo, que associa cada produto aos seus perigos e guarda a fonte e a data de validação da classificação. Cada par produto-perigo só pode existir uma vez.
- Que documentação tem? Cada produto pode ter várias Fichas de Segurança, de fornecedores, versões e idiomas diferentes. É uma relação de 1:N, em que cada ficha pertence a um único produto.
- Com que outros produtos não pode estar? A entidade Incompatibilidade liga dois produtos entre si, o produto A e o produto B, e regista o motivo, a fonte documental e a data de validação. Trata-se de uma relação N:M de ProdutoQuimico consigo próprio. Dois produtos nunca podem ser incompatíveis consigo mesmos, e cada par é guardado numa só ordem, para que “A incompatível com B” e “B incompatível com A” não sejam registados duas vezes.
- Onde está guardado? É a pergunta do bloco seguinte.


*3. O armazenamento*
Os espaços físicos estão representados em LocalArmazenamento: armazéns, salas, armários, hottes, etc., com a capacidade máxima e as temperaturas mínima e máxima recomendadas. Os locais podem organizar-se em hierarquia: um armazém pode dividir-se em várias salas, cada uma com os seus requisitos. Para isso, cada local pode ter um local “pai”, numa relação 1:N do local consigo próprio, e nenhum local pode ser pai de si mesmo.
A ligação entre produtos e locais é uma relação N:M: o mesmo produto pode estar em vários locais e o mesmo local pode albergar vários produtos. A entidade Armazenamento resolve-a e guarda a quantidade existente, a unidade, a data do registo e a data de validade. A quantidade nunca pode ser negativa.

Em suma, o ChemSafe liga pessoas (Conta e Perfil) a um catálogo de substâncias (ProdutoQuimico) e à informação de segurança que as acompanha (perigos, fichas e incompatibilidades), e relaciona essas substâncias com os espaços onde estão guardadas (LocalArmazenamento e Armazenamento). As três relações N:M do modelo (produto–perigo, produto–local e produto–produto) são resolvidas por entidades intermédias, e em todas as relações 1:N a chave estrangeira fica do lado “muitos”.

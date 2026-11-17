[ChemSafe_ER_Interativo.drawio](https://github.com/user-attachments/files/34927515/ChemSafe_ER_Interativo.drawio)[ChemSafe_ER_Interativo.drawio](https://github.com/user-attachments/files/34927497/ChemSafe_ER_Interativo.drawio)
# Diagrama Entidade-Relacionamento

<img width="1241" height="702" alt="image" src="https://github.com/user-attachments/assets/3314763b-8ae1-4c19-8e09-f55bfd745ae9" />


## Observações
O diagrama entidade-relacionamento do ChemSafe representa o modelo de dados da aplicação, organizado em três domínios: utilizadores e listas, catálogo químico e armazenamento. Usa a notação de pé-de-galinha (crow’s foot), em que cada ligação traduz uma chave estrangeira e indica a respetiva cardinalidade. Conta e Perfil estão em relação 1:1, separando os dados de autenticação dos de apresentação. A unicidade da chave estrangeira conta_ID em Perfil garante essa cardinalidade ao nível da base de dados. Uma Conta pode possuir várias Listas (1:N), identificadas pelo par (conta_ID, nome).

As relações muitos-para-muitos não são implementáveis diretamente no modelo relacional, pelo que são decompostas em entidades associativas, representadas com contorno tracejado. ListaProduto resolve a relação entre Lista e ProdutoQuimico, e ProdutoPerigo a relação entre ProdutoQuimico e Perigo. Em ambas, a chave primária composta impede associações duplicadas. O Armazenamento liga ProdutoQuimico a LocalArmazenamento e tem chave primária própria (armazenamento_ID), o que permite registar o mesmo produto no mesmo local em ocasiões distintas, com quantidades e validades diferentes.

A entidade ProdutoQuimico ocupa a posição central, por ser o ponto de convergência das restantes. Relaciona-se em 1:N com FichaSeguranca, que guarda as versões do documento de segurança, e com Incompatibilidade, que a referencia duas vezes (papéis A e B), configurando uma relação N:M reflexiva. Como os pares (A, B) e (B, A) exprimem a mesma incompatibilidade, deve impor-se uma ordenação entre as duas chaves e uma restrição de unicidade sobre o par. Por fim, a auto-relação em LocalArmazenamento, através de local_pai_ID, modela uma hierarquia de locais em que cada um tem no máximo um pai (0..1) e vários filhos (0..N). O modelo relacional não impede ciclos nesta hierarquia, pelo que essa verificação deve ser assegurada pela aplicação.

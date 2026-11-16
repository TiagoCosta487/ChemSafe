[ChemSafe_ER_Interativo.drawio](https://github.com/user-attachments/files/34927515/ChemSafe_ER_Interativo.drawio)[ChemSafe_ER_Interativo.drawio](https://github.com/user-attachments/files/34927497/ChemSafe_ER_Interativo.drawio)
# Diagrama Entidade-Relacionamento

Este diagrama representa a estrutura da base de dados do ChemSafe, incluindo as entidades, os respetivos atributos, as chaves primárias (PK),
as chaves estrangeiras (FK) e as relações de cardinalidade.

<img width="1307" height="610" alt="image" src="https://github.com/user-attachments/assets/d80a6a95-fb2a-4f95-ad2e-d3f4f7206304" />


## Interpretação das cardinalidades

- `||--||` : relação 1:1 — exatamente um para exatamente um.
- `||--o{` : relação 1:N — exatamente um para zero ou muitos.
- `|o--o{` : relação 0..1 para zero ou muitos.


## Observações

- A relação Conta–Perfil é 1:1.
- ProdutoQuimico–Perigo é N:M, implementada através de ProdutoPerigo.
- ProdutoQuimico–FichaSeguranca é 1:N.
- ProdutoQuimico–Armazenamento e LocalArmazenamento–Armazenamento são 1:N.
- A entidade LocalArmazenamento apresenta uma relação hierárquica consigo própria.
- Incompatibilidade associa dois produtos químicos distintos.

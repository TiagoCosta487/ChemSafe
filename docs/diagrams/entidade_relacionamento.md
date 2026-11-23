[ChemSafe_ER_Interativo.drawio](https://github.com/user-attachments/files/34927515/ChemSafe_ER_Interativo.drawio)[ChemSafe_ER_Interativo.drawio](https://github.com/user-attachments/files/34927497/ChemSafe_ER_Interativo.drawio)
# Diagrama Entidade-Relacionamento

<img width="1241" height="702" alt="image" src="https://github.com/user-attachments/assets/3314763b-8ae1-4c19-8e09-f55bfd745ae9" />
**Figura X — Diagrama Entidade-Relacionamento do ChemSafe.**

## Observações
### Diagrama Entidade-Relacionamento

O diagrama entidade-relacionamento apresenta a estrutura lógica da base de dados do ChemSafe, identificando as principais entidades, os respetivos atributos e as relações estabelecidas entre elas. A representação permite compreender a forma como a informação é organizada e relacionada, incluindo as chaves primárias (PK), as chaves estrangeiras (FK) e as restrições de unicidade (UQ).

As entidades encontram-se agrupadas de acordo com as principais áreas funcionais do sistema: gestão de utilizadores e listas pessoais, catálogo de informação química e gestão do armazenamento.



A estrutura contempla relações de um-para-muitos (1:N), relações de muitos-para-muitos (N:M), representadas através de entidades associativas, e uma relação recursiva na entidade LocalArmazenamento, que permite definir hierarquias entre diferentes locais físicos.

Destaca-se ainda a entidade Incompatibilidade, que estabelece duas relações distintas com ProdutoQuimico, identificando os dois produtos envolvidos em cada registo. Esta organização permite documentar incompatibilidades entre substâncias sem duplicar a informação relativa aos produtos químicos.

# Diagrama das entradas e saídas do ChemSafe

<img width="1210" height="662" alt="image" src="https://github.com/user-attachments/assets/86a552fc-4dd3-4f37-8d2e-c79c8baf6350" />


## Observações

Este diagrama ilustra de forma clara a fronteira entre o programa e o seu exterior. No centro, o núcleo do sistema ChemSafe concentra todas as operações lógicas e de armazenamento relacionadas com a gestão de substâncias puras, inventário físico, classificações de perigo GHS/CLP, fichas de segurança e controlo rigoroso de incompatibilidades químicas.

Do lado esquerdo, encontram-se os atores humanos divididos pelos seus papéis: o Utilizador Comum, que interage com o sistema para submeter dados operacionais (contas, produtos, registos de stock e upload de FDS) e consultar informações cruciais (propriedades, inventários e alertas); e o Administrador, responsável pelas operações estruturais de alto nível, como a gestão do catálogo global de perigos, a validação de incompatibilidades e a configuração da hierarquia e capacidades dos locais de armazenamento.

Do lado direito, encontram-se os fornecedores de dados externos e normativos que alimentam o rigor científico da aplicação. O motivo de se separarem duas fontes diferentes baseia-se na natureza e na origem distinta dos dados que entram no sistema:

- Fontes Externas / Documentais (PubChem, NIST, Regulamentação GHS/CLP): Representam bases de dados científicas de referência global e quadros regulamentares oficiais. A informação que daqui provém é intrínseca, universal e independente de marcas comerciais (como a massa molar de um composto, a fórmula química, a densidade a 20ºC ou os códigos H regulamentados pela União Europeia). Servem para fundamentar a caraterização físico-química e o catálogo de perigos padrão.
- Fornecedor (Emissor Oficial de Fichas de Segurança): Representa a entidade comercial específica (o fabricante, laboratório ou distribuidor) que comercializa o produto químico. O fornecedor não dita a ciência universal da molécula, mas é o responsável legal e comercial por emitir a Ficha de Dados de Segurança (FDS) específica do produto, com a versão, o idioma, a data de emissão e os contactos de emergência próprios daquela cadeia de fornecimento.


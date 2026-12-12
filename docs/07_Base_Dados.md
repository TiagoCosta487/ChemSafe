# Base de Dados do ChemSafe

## 1. Introdução

A base de dados do ChemSafe armazena a informação necessária ao funcionamento da aplicação.

Inclui contas, perfis, produtos químicos, perigos, Fichas de Dados de Segurança, incompatibilidades, listas pessoais, locais de armazenamento, inventário e informação complementar proveniente de fontes externas.

A base de dados utiliza MySQL e é acedida exclusivamente através do backend.

## 2. Tecnologia utilizada

O sistema de gestão de base de dados utilizado é o MySQL.

A administração e consulta da base de dados são realizadas através do MySQL Workbench.

A comunicação entre a aplicação e a base de dados é feita pelo backend Node.js, utilizando o módulo `mysql2`.

O frontend não comunica diretamente com o MySQL. Envia pedidos HTTP ao backend, que executa as operações necessárias e devolve os resultados.

## 3. Organização da base de dados

O modelo conceptual prevê 18 tabelas funcionais.

### 3.1. Tabelas principais

| Tabela | Finalidade |
|---|---|
| Conta | Dados de autenticação e papel da conta. |
| Perfil | Nome e preferências do utilizador. |
| ProdutoQuimico | Identificação e propriedades das substâncias. |
| Lista | Listas pessoais dos utilizadores. |
| ListaProduto | Associação entre listas e produtos. |
| Perigo | Informação geral dos perigos GHS. |
| ProdutoPerigo | Associação dos produtos aos perigos. |
| LocalArmazenamento | Estrutura dos locais físicos. |
| Armazenamento | Quantidades e localização dos produtos. |
| FichaSeguranca | Metadados e aplicabilidade das FDS. |
| Incompatibilidade | Relações documentadas entre produtos. |

### 3.2. Tabelas complementares

| Tabela | Finalidade |
|---|---|
| CandidatoPubChem | Candidatos que aguardam decisão administrativa. |
| ProdutoNIST | Identificação e informação geral do NIST. |
| PropriedadeNIST | Propriedades adicionais do NIST. |
| ProdutoSVHC | Informação regulamentar SVHC. |
| ProdutoAutorizacao | Informação sobre autorização. |
| ProdutoRestricao | Informação sobre restrições. |
| ReferenciaArmazenamento | Referências documentais associadas aos locais. |

## 4. Relações e integridade

A base de dados utiliza chaves primárias e estrangeiras para relacionar os registos.

As principais relações incluem:
- Conta e Perfil;
- Conta e Lista;
- Lista e ProdutoQuimico;
- ProdutoQuimico e ProdutoPerigo;
- ProdutoQuimico e FichaSeguranca;
- ProdutoQuimico e Incompatibilidade;
- ProdutoQuimico e Armazenamento;
- LocalArmazenamento e Armazenamento;
- LocalArmazenamento e os seus sublocais.

A tabela ListaProduto implementa uma relação muitos-para-muitos entre listas e produtos.

A tabela Incompatibilidade utiliza duas referências a ProdutoQuimico, correspondentes aos produtos A e B.

## 5. Restrições e regras de integridade

O modelo utiliza diferentes mecanismos de integridade:

- `PRIMARY KEY` para identificar cada registo;
- `FOREIGN KEY` para estabelecer relações;
- `UNIQUE` para impedir duplicações;
- `NOT NULL` para campos obrigatórios;
- `CHECK` para validar determinadas condições;
- `DEFAULT` para definir valores por omissão.

Entre as regras existentes nos scripts encontram-se:
- Email único por conta;
- CAS e identificador PubChem únicos quando preenchidos;
- Quantidades de armazenamento não negativas;
- Temperatura mínima inferior ou igual à máxima, quando ambas existem;
- Produto e local obrigatórios nos registos de armazenamento;
- Prevenção de incompatibilidades de um produto consigo próprio;
- Associação única entre produto e local de armazenamento.

## 6. Procedimentos, funções e triggers

Os scripts SQL incluem três procedimentos armazenados:

- `sp_pesquisar_produto` – pesquisa produtos;
- `sp_consultar_inventario_local` – consulta o inventário de um local;
- `sp_consultar_perigos_produto` – consulta os perigos associados a um produto.

Incluem também três funções:

- `fn_total_perigos` – obtém o número de perigos associados a um produto;
- `fn_total_fichas` – obtém o número de FDS associadas;
- `fn_total_locais_produto` – obtém o número de locais onde o produto está registado.

Os triggers complementam as regras de integridade:
- Validam a hierarquia dos locais;
- Impedem ciclos na estrutura hierárquica;
- Normalizam os pares de produtos nas incompatibilidades;
- Impedem que um produto seja incompatível consigo próprio.

## 7. Integração de fontes externas

### PubChem

O PubChem é utilizado para pesquisar substâncias e obter dados de identificação e propriedades.

Os resultados podem ser guardados em `CandidatoPubChem`. A integração no catálogo principal depende de aprovação administrativa.

### NIST

O projeto inclui operações de pesquisa no NIST e estruturas destinadas a guardar identificadores e propriedades adicionais.

A existência das tabelas `ProdutoNIST` e `PropriedadeNIST` não significa que todos os produtos tenham dados importados. A importação de propriedades adicionais não deve ser apresentada como uma funcionalidade completa.

### ECHA

O projeto inclui operações de pesquisa ECHA e estruturas destinadas a registar informação sobre:
- Substâncias SVHC;
- Autorizações;
- Restrições.

A presença destas estruturas não equivale a uma sincronização integral com a base de dados da ECHA.

### CAMEO

A informação CAMEO é utilizada no contexto das incompatibilidades e da reatividade.

A importação é encaminhada pela funcionalidade de incompatibilidades. A fonte e o âmbito dos dados devem ser mantidos, especialmente quando a informação original se refere a soluções ou formas específicas de uma substância.

### Referências de armazenamento

A tabela `ReferenciaArmazenamento` permite associar fontes documentais e recomendações a locais de armazenamento.

## 8. Scripts SQL do projeto

Os scripts SQL estão organizados em `database/scripts/`.

| Ficheiro | Finalidade |
|---|---|
| 01_Schema.sql | Criação das 11 tabelas principais na versão inicial do esquema. |
| 02_Dados_Teste.sql | Dados destinados a demonstração e testes. |
| 03_Verificação.sql | Consultas para verificar a base de dados. |
| 04_Queries.sql | Consultas SQL de exemplo. |
| 05_Procedures.sql | Procedimentos armazenados. |
| 06_Functions.sql | Funções SQL. |
| 07_Triggers.sql | Triggers de validação e normalização. |
| 08_Importacao_PubChem.sql | Estrutura de candidatos PubChem. |
| 09_Compostos_Exemplo.sql | Dados de exemplo de substâncias. |
| 10_Dados_NIST.sql | Estruturas NIST. |
| 11_Estruturas_ECHA.sql | Estruturas regulamentares ECHA. |
| 12_Referencias_Armazenamento.sql | Estrutura das referências de armazenamento. |

O script `02_Dados_Teste.sql` destina-se a uma base de dados de demonstração e não deve ser executado indiscriminadamente sobre uma base de dados já preenchida.

## 9. Diferenças conhecidas entre os scripts e o backend

A estrutura SQL de referência não está totalmente alinhada com a versão atual do backend.

Em particular:

**FichaSeguranca**

O backend utiliza campos adicionais para registar o âmbito de aplicação, concentração, unidade, pureza, forma de apresentação, estado de validação, URL da fonte e observações de aplicabilidade.

Estes campos não estão todos presentes na definição original da tabela em `01_Schema.sql`.

**Incompatibilidade**

O backend utiliza campos adicionais para a classificação da fonte, âmbito dos produtos A e B e estado de validação.

Estes campos não estão todos presentes na definição original da tabela em `01_Schema.sql`.

Por este motivo, os scripts atuais não devem ser considerados uma reprodução integral da estrutura utilizada pela aplicação.

Esta diferença deve ser resolvida numa revisão própria dos scripts, comparando-os com a estrutura real do MySQL. Não se devem executar alterações sem uma cópia de segurança e validação prévia.

## 10. Segurança e manutenção

As credenciais da base de dados são configuradas através do ficheiro `backend/.env`.

Este ficheiro contém informação privada e não deve ser publicado no GitHub.

A aplicação utiliza autenticação JWT e verifica as permissões no backend antes de permitir operações protegidas.

Devem ser realizadas cópias de segurança regulares da base de dados, guardadas num local seguro.

## 11. Considerações finais

A base de dados constitui o núcleo de armazenamento do ChemSafe.

O modelo relacional permite organizar a informação e manter relações entre produtos, perigos, documentos, incompatibilidades e locais de armazenamento.

A manutenção dos scripts SQL e da documentação deve acompanhar a evolução do backend, para que a estrutura descrita corresponda à efetivamente utilizada.
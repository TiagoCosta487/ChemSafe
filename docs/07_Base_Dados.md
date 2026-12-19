
# 7. Base de Dados

## 7.1. Introdução

A base de dados constitui um dos componentes centrais do ChemSafe, sendo responsável pelo armazenamento persistente e pela organização da informação utilizada pela aplicação.

A modelação teve como objetivo representar as substâncias químicas, os respetivos perigos, fichas de segurança, incompatibilidades, listas pessoais e locais de armazenamento.

Foi adotado o modelo relacional, implementado através do sistema de gestão de bases de dados MySQL.

A base de dados utilizada pela aplicação denomina-se `chemsafe` e encontra-se organizada em 18 tabelas:

- 11 tabelas principais, correspondentes às entidades centrais.
- 7 tabelas auxiliares, destinadas à integração de informação externa e documental.

## 7.2. Arquitetura geral do sistema

O ChemSafe utiliza uma arquitetura de três camadas, complementada pela comunicação com fontes externas.

| Camada | Tecnologia | Responsabilidade |
|---|---|---|
| Frontend | React 19 e Vite 8 | Interface gráfica, navegação e interação com os utilizadores. |
| Backend | Node.js e Express 5 | API REST, autenticação, autorização, validações e lógica de negócio. |
| Base de dados | MySQL 8 | Armazenamento persistente e integridade dos dados. |
| Acesso à base de dados | mysql2 | Comunicação entre o backend e o MySQL. |
| Fontes externas | PubChem, NIST, ECHA e CAMEO | Consulta e enriquecimento da informação química. |

A comunicação entre frontend e backend é efetuada através de pedidos HTTP.

O frontend não acede diretamente à base de dados nem executa diretamente consultas às fontes externas. Todas as operações são encaminhadas para o backend, que processa os pedidos e devolve os resultados.

Esta separação permite centralizar as regras de negócio e garantir que as operações administrativas são devidamente autorizadas.

## 7.3. Organização das tabelas

As 18 tabelas encontram-se agrupadas de acordo com a respetiva finalidade.

| Grupo | Tabelas | Finalidade |
|---|---|---|
| Contas e utilizadores | Conta, Perfil | Autenticação e preferências dos utilizadores. |
| Catálogo químico | ProdutoQuimico | Identificação e propriedades das substâncias. |
| Listas pessoais | Lista, ListaProduto | Organização individual de produtos químicos. |
| Segurança química | Perigo, ProdutoPerigo, FichaSeguranca, Incompatibilidade | Registo de perigos, FDS e incompatibilidades. |
| Armazenamento | LocalArmazenamento, Armazenamento | Organização dos locais e respetivo inventário. |
| PubChem | CandidatoPubChem | Conservação de candidatos sujeitos a aprovação administrativa. |
| NIST | ProdutoNIST, PropriedadeNIST | Estruturas destinadas à associação e conservação de dados do NIST. |
| ECHA | ProdutoSVHC, ProdutoAutorizacao, ProdutoRestricao | Estruturas de informação regulamentar. |
| Referências | ReferenciaArmazenamento | Referências documentais associadas aos locais. |

## 7.4. Modelo relacional e relações

A base de dados utiliza chaves primárias e estrangeiras para estabelecer relações entre as diferentes tabelas.

As principais relações são:

| Relação | Cardinalidade | Implementação |
|---|---|---|
| Conta – Perfil | 1:1 | Chave estrangeira única em Perfil. |
| Conta – Lista | 1:N | Chave estrangeira `conta_ID` em Lista. |
| Lista – ProdutoQuimico | N:N | Tabela associativa ListaProduto. |
| ProdutoQuimico – Perigo | N:N | Tabela associativa ProdutoPerigo. |
| ProdutoQuimico – LocalArmazenamento | N:N | Tabela associativa Armazenamento. |
| ProdutoQuimico – FichaSeguranca | 1:N | Chave estrangeira em FichaSeguranca. |
| ProdutoQuimico – Incompatibilidade | 1:N | Duas chaves estrangeiras em Incompatibilidade. |
| LocalArmazenamento – LocalArmazenamento | 1:N | Chave estrangeira autorreferenciada `local_pai_ID`. |

As relações muitos-para-muitos são resolvidas através de tabelas associativas, evitando a repetição de informação e permitindo estabelecer relações consistentes entre as entidades.

A tabela Incompatibilidade possui duas referências diferentes a ProdutoQuimico, identificando os dois elementos envolvidos na relação.

## 7.5. Tipos de dados utilizados

Foram utilizados diferentes tipos de dados MySQL, escolhidos de acordo com a natureza da informação armazenada.

| Tipo MySQL | Aplicação |
|---|---|
| INT | Identificadores e referências entre tabelas. |
| BIGINT | Identificadores de associações com maior dimensão prevista. |
| VARCHAR(n) | Nomes, códigos, emails, unidades e referências. |
| TEXT | Descrições, motivos e observações. |
| DECIMAL(p,s) | Quantidades, massas, concentrações e temperaturas. |
| DATE | Datas de emissão, revisão e validade. |
| DATETIME | Registo de operações e momentos de validação. |
| ENUM | Atributos com um conjunto fechado de valores. |
| TINYINT(1) | Valores booleanos, como a ativação de um produto. |

A utilização de DECIMAL permite representar valores numéricos com precisão adequada, especialmente em quantidades e propriedades físico-químicas.

## 7.6. Integridade e restrições

A integridade dos dados é assegurada através de diferentes mecanismos.

### 7.6.1. Chaves primárias

Cada tabela possui uma chave primária que permite identificar individualmente os seus registos.

Nas tabelas associativas, podem ser utilizadas chaves primárias compostas para impedir associações duplicadas.

### 7.6.2. Chaves estrangeiras

As chaves estrangeiras garantem que as relações entre tabelas apontam para registos existentes.

Por exemplo:
- Um perfil tem de pertencer a uma conta existente.
- Uma lista tem de estar associada a uma conta existente.
- Uma FDS tem de estar associada a um produto existente.
- Um registo de armazenamento tem de identificar um produto e um local existentes.

### 7.6.3. Restrições de unicidade

Foram definidas restrições de unicidade para impedir duplicações relevantes.

| Campo ou combinação | Finalidade |
|---|---|
| Conta.email | Impedir contas com o mesmo email. |
| ProdutoQuimico.CAS | Evitar duplicação de números CAS. |
| ProdutoQuimico.pubchem_ID | Evitar duplicação de identificadores PubChem. |
| Perfil.conta_ID | Garantir um único perfil por conta. |
| Lista (conta_ID, nome) | Impedir listas com nomes repetidos dentro da mesma conta. |
| ListaProduto (lista_ID, produto_ID) | Impedir produtos repetidos na mesma lista. |
| Incompatibilidade (produto_A_ID, produto_B_ID, fonte) | Evitar a repetição de uma incompatibilidade para a mesma fonte. |

### 7.6.4. Restrições CHECK e validações

Foram definidas restrições para controlar a validade dos dados.

| Regra | Mecanismo |
|---|---|
| Quantidades de armazenamento não negativas | Restrição e validação no backend. |
| Temperatura mínima inferior ou igual à máxima | Restrição de integridade. |
| Datas de revisão coerentes com as datas de emissão | Restrição CHECK. |
| Pureza entre 0 e 100% | Restrição de domínio. |
| Concentração não negativa | Restrição de domínio. |
| Incompatibilidades entre produtos distintos | Restrição de integridade. |
| Ordem consistente dos produtos numa incompatibilidade | Restrição CHECK. |
| Prevenção de ciclos na hierarquia dos locais | Validação no backend. |

Na tabela Incompatibilidade, a restrição de ordem dos identificadores permite representar cada par numa única ordem, evitando duplicações do tipo (A, B) e (B, A).

Não existem triggers nem views na versão atual. As validações complementares são realizadas na lógica do backend e através das restrições definidas na base de dados.

## 7.7. Procedimentos e funções armazenadas

A base de dados inclui dois procedimentos armazenados e duas funções SQL.

### 7.7.1. Procedimentos armazenados

| Procedimento | Finalidade |
|---|---|
| `sp_consultar_inventario_local` | Consultar os produtos e respetivas quantidades registadas num local. |
| `sp_pesquisar_produto` | Pesquisar substâncias químicas na base de dados. |

### 7.7.2. Funções armazenadas

| Função | Finalidade |
|---|---|
| `fn_total_fichas` | Calcular o número de FDS associadas a uma substância. |
| `fn_total_perigos` | Calcular o número de perigos associados a uma substância. |

Estes objetos encontram-se definidos na base de dados, mas as rotas do backend da versão atual não efetuam chamadas aos procedimentos ou funções.

## 7.8. Scripts SQL do projeto

A estrutura e a gestão da base de dados encontram-se distribuídas por 12 scripts SQL.

| Ficheiro | Objetivo |
|---|---|
| `01_Schema.sql` | Criar as 11 tabelas principais e respetivas relações. |
| `02_Dados_Teste.sql` | Inserir dados destinados a demonstração e testes. |
| `03_Verificação.sql` | Executar consultas para verificar a estrutura e os dados da base de dados. |
| `04_Queries.sql` | Disponibilizar consultas SQL de exemplo. |
| `05_Procedures.sql` | Criar os procedimentos armazenados. |
| `06_Functions.sql` | Criar as funções armazenadas. |
| `07_Validacoes_Backend.sql` | Documentar e apoiar a verificação de regras e validações realizadas na aplicação. |
| `08_Importacao_PubChem.sql` | Criar as estruturas associadas à importação de candidatos PubChem. |
| `09_Compostos_Exemplo.sql` | Inserir compostos químicos de exemplo. |
| `10_Dados_NIST.sql` | Criar estruturas destinadas à informação complementar do NIST. |
| `11_Estruturas_ECHA.sql` | Criar estruturas destinadas à informação regulamentar da ECHA. |
| `12_Referencias_Armazenamento.sql` | Criar estruturas para referências documentais de armazenamento. |

Numa instalação nova, os scripts responsáveis pela criação da estrutura são executados pela seguinte ordem:

1. `01_Schema.sql`
2. `08_Importacao_PubChem.sql`
3. `10_Dados_NIST.sql`
4. `11_Estruturas_ECHA.sql`
5. `12_Referencias_Armazenamento.sql`

Os restantes scripts destinam-se à demonstração, consulta, verificação ou criação de objetos complementares.

## 7.9. Dados armazenados

O catálogo do ChemSafe contém substâncias químicas identificadas através de diferentes atributos, como o nome comum, nome IUPAC, CAS, identificador PubChem e fórmula química.

Entre os primeiros compostos registados encontram-se:

| ID | Substância | CAS | PubChem CID | Fórmula |
|---|---|---|---|---|
| 1 | Acetona | 67-64-1 | 180 | C3H6O |
| 2 | Etanol | 64-17-5 | 702 | C2H6O |
| 3 | Hidróxido de sódio | 1310-73-2 | 14798 | NaOH |
| 4 | Metanol | 67-56-1 | 887 | CH4O |
| 5 | Cloreto de hidrogénio | 7647-01-0 | 313 | HCl |

O catálogo foi posteriormente enriquecido através da importação de compostos do PubChem.

Os dados químicos são complementados por classificações de perigo, fichas de segurança, referências documentais e informação de armazenamento.

## 7.10. Integração de fontes externas

A base de dados foi preparada para conservar informação proveniente de diferentes fontes externas.

### PubChem

A tabela CandidatoPubChem permite guardar substâncias pesquisadas antes da respetiva aprovação administrativa.

Os candidatos podem ser analisados e aprovados ou rejeitados. Quando aprovados, os dados são integrados no catálogo, evitando duplicações.

### NIST

As tabelas ProdutoNIST e PropriedadeNIST foram preparadas para associar produtos a informação complementar do NIST.

Na versão atual, estas estruturas não são preenchidas pelas rotas da aplicação.

### ECHA

As tabelas ProdutoSVHC, ProdutoAutorizacao e ProdutoRestricao foram preparadas para representar informação regulamentar.

Na versão atual, não existe importação automática dos dados da ECHA para estas tabelas.

### CAMEO

A informação de compatibilidade proveniente da CAMEO pode ser consultada através do ficheiro disponibilizado, mas não é automaticamente importada para a tabela Incompatibilidade.

## 7.11. Decisões de modelação

Durante a conceção da base de dados foram consideradas várias decisões importantes.

**Separação entre substâncias e FDS**

O catálogo representa substâncias químicas individuais, enquanto a entidade FichaSeguranca permite identificar se um documento se aplica a uma substância pura, solução ou mistura.

Esta separação evita atribuir automaticamente propriedades ou classificações de uma preparação comercial à substância pura.

**Gestão de incompatibilidades**

As incompatibilidades são registadas como relações documentadas entre dois produtos, mantendo a identificação da fonte e da classificação.

A ausência de um registo não significa que duas substâncias sejam compatíveis.

**Hierarquia dos locais**

A utilização de uma referência autorrelacionada em LocalArmazenamento permite representar diferentes níveis de armazenamento, como laboratórios, armários e prateleiras.

**Informação externa**

As estruturas auxiliares permitem conservar dados provenientes de fontes externas sem misturar diretamente toda a informação com as entidades principais.

**Validação administrativa**

As FDS e incompatibilidades possuem estados de validação, permitindo distinguir informação por verificar, validada ou rejeitada.

## 7.12. Considerações finais

A base de dados do ChemSafe foi concebida para assegurar a organização e consistência da informação química.

A utilização do modelo relacional permite representar as relações entre as diferentes entidades, enquanto as chaves, restrições e validações garantem a integridade dos dados.

A separação entre as tabelas principais e auxiliares permite ainda preparar o sistema para futuras integrações e expansão do catálogo.


# Base de Dados do ChemSafe

## 1. Introdução

A base de dados do ChemSafe é responsável pelo armazenamento e organização da informação utilizada pela aplicação, incluindo contas de utilizador, substâncias químicas, perigos, Fichas de Dados de Segurança (FDS), incompatibilidades, listas pessoais e locais de armazenamento.

O sistema utiliza o modelo relacional, implementado em MySQL, e encontra-se organizado em 18 tabelas. Estas dividem-se em 11 tabelas principais, que suportam as funcionalidades centrais da aplicação, e 7 tabelas complementares, destinadas à integração de informação proveniente de fontes externas e à documentação dos locais de armazenamento.

A base de dados não é acedida diretamente pelo frontend. Todas as operações são encaminhadas para o backend, responsável por executar as consultas, validar os dados e controlar as permissões de acesso.

## 2. Tecnologia e acesso à base de dados

O sistema de gestão de base de dados utilizado é o **MySQL**, com o motor de armazenamento InnoDB e codificação de caracteres UTF-8 através de `utf8mb4`.

A administração e consulta da base de dados são realizadas através do MySQL Workbench.

A comunicação entre o backend e o MySQL é assegurada pelo módulo `mysql2`, utilizado para estabelecer a ligação e executar instruções SQL.

A arquitetura de acesso segue o seguinte fluxo:

1. O utilizador realiza uma operação na interface.
2. O frontend envia um pedido HTTP para a API.
3. O backend recebe o pedido e verifica os dados e as permissões aplicáveis.
4. Quando necessário, o backend executa operações na base de dados.
5. O resultado é devolvido ao frontend através da resposta da API.

Esta separação evita que as credenciais de acesso à base de dados sejam expostas no navegador e centraliza as regras de validação e autorização no servidor.

## 3. Organização e estrutura das tabelas

A base de dados encontra-se organizada em dois grupos: tabelas principais e tabelas complementares.

### 3.1. Tabelas principais

As 11 tabelas principais representam os elementos centrais do domínio funcional do ChemSafe.

| Tabela | Finalidade |
|---|---|
| `Conta` | Armazena os dados de autenticação e o papel de cada conta. |
| `Perfil` | Guarda informação complementar do utilizador, como o nome apresentado e as preferências. |
| `ProdutoQuimico` | Representa as substâncias químicas do catálogo e as respetivas propriedades de identificação e caracterização. |
| `Lista` | Armazena as listas pessoais criadas pelos utilizadores. |
| `ListaProduto` | Estabelece a associação entre listas e produtos químicos. |
| `Perigo` | Contém a informação geral dos perigos e respetiva classificação GHS. |
| `ProdutoPerigo` | Associa os produtos químicos aos perigos identificados. |
| `LocalArmazenamento` | Representa os locais físicos e a sua organização hierárquica. |
| `Armazenamento` | Regista os produtos existentes nos locais, incluindo quantidades e unidades. |
| `FichaSeguranca` | Guarda os metadados, a aplicabilidade e o estado de validação das FDS associadas aos produtos. |
| `Incompatibilidade` | Regista relações de incompatibilidade ou compatibilidade documentadas entre pares de produtos. |

A tabela `ProdutoQuimico` constitui o núcleo do catálogo. Cada registo representa uma substância química identificada através de atributos como o nome comum, nome IUPAC, número CAS, identificador PubChem, fórmula química, massa molar, massa volúmica e estado físico.

A separação entre `Perigo` e `ProdutoPerigo` evita repetir a descrição geral de um perigo em cada produto. A primeira tabela contém a informação de referência, enquanto a segunda representa a associação dessa informação a uma substância.

A tabela `FichaSeguranca` permite associar várias fichas ao mesmo produto. Esta opção é importante porque uma substância pode possuir documentos de diferentes fornecedores, idiomas, datas de emissão ou revisão e âmbitos de aplicação.

A tabela `Incompatibilidade` utiliza duas chaves estrangeiras para `ProdutoQuimico`, identificando os dois elementos da relação através de `produto_A_ID` e `produto_B_ID`.

### 3.2. Tabelas complementares

As sete tabelas complementares suportam funcionalidades específicas e a integração de informação externa.

| Tabela | Finalidade |
|---|---|
| `CandidatoPubChem` | Guarda os candidatos obtidos através da pesquisa PubChem, antes da respetiva decisão administrativa. |
| `ProdutoNIST` | Associa um produto do catálogo à sua identificação na fonte NIST. |
| `PropriedadeNIST` | Permite armazenar propriedades adicionais obtidas a partir da fonte NIST. |
| `ProdutoSVHC` | Regista associações a substâncias incluídas na lista de substâncias que suscitam elevada preocupação. |
| `ProdutoAutorizacao` | Guarda informação relativa a entradas da lista de autorização da ECHA. |
| `ProdutoRestricao` | Guarda informação relativa a entradas da lista de restrições da ECHA. |
| `ReferenciaArmazenamento` | Associa referências documentais e recomendações aos locais de armazenamento. |

Estas tabelas complementam o modelo principal sem concentrar toda a informação externa numa única estrutura.

A separação permite conservar os identificadores, os dados específicos de cada fonte, as datas de consulta e as referências documentais relevantes.

## 4. Relações entre as tabelas

As relações entre as tabelas são implementadas através de chaves primárias e estrangeiras.

As principais relações do modelo são:

| Relação | Tipo | Descrição |
|---|---|---|
| `Conta` – `Perfil` | 1:1 | Cada conta possui um perfil associado. |
| `Conta` – `Lista` | 1:N | Uma conta pode criar várias listas pessoais. |
| `Lista` – `ProdutoQuimico` | N:N | Uma lista pode conter vários produtos e um produto pode pertencer a várias listas, através de `ListaProduto`. |
| `ProdutoQuimico` – `Perigo` | N:N | Um produto pode estar associado a vários perigos, através de `ProdutoPerigo`. |
| `ProdutoQuimico` – `FichaSeguranca` | 1:N | Um produto pode possuir várias FDS. |
| `ProdutoQuimico` – `Incompatibilidade` | 1:N | Um produto pode participar em várias relações de incompatibilidade, como produto A ou produto B. |
| `ProdutoQuimico` – `LocalArmazenamento` | N:N | Um produto pode estar registado em vários locais e cada local pode conter vários produtos, através de `Armazenamento`. |
| `Conta` – `Armazenamento` | 1:N, opcional | Um registo de armazenamento pode identificar a conta responsável pelo seu registo. |
| `LocalArmazenamento` – `LocalArmazenamento` | 1:N, hierárquica | Um local pode conter sublocais, através da referência ao respetivo local pai. |

As tabelas `ListaProduto`, `ProdutoPerigo` e `Armazenamento` permitem representar relações muitos-para-muitos através de estruturas próprias.

A tabela `Incompatibilidade` apresenta uma particularidade: possui duas relações distintas com `ProdutoQuimico`, uma para cada elemento do par. A utilização de dois campos permite identificar claramente os produtos envolvidos e consultar as relações a partir de qualquer um dos lados.

A hierarquia de armazenamento é representada através de uma chave estrangeira da tabela `LocalArmazenamento` para a própria tabela. Desta forma, é possível organizar espaços físicos em diferentes níveis, como edifícios, salas, armários ou compartimentos.

## 5. Integridade e regras de validação

A integridade dos dados é assegurada através de mecanismos do MySQL e de validações executadas pelo backend.

### 5.1. Restrições implementadas no MySQL

O modelo utiliza diferentes mecanismos de integridade:

- **PRIMARY KEY:** identifica inequivocamente cada registo.
- **FOREIGN KEY:** garante a existência dos registos referenciados.
- **UNIQUE:** impede a repetição de valores ou combinações de valores definidos como únicos.
- **NOT NULL:** impede que determinados campos obrigatórios fiquem sem valor.
- **CHECK:** valida condições específicas sobre os valores introduzidos.
- **DEFAULT:** define valores automaticamente quando não é indicado outro valor.

Entre as restrições existentes encontram-se:

| Regra | Implementação |
|---|---|
| Identificação única das contas | Restrição `UNIQUE` sobre o email. |
| Identificação dos produtos | Restrições `UNIQUE` sobre CAS e identificador PubChem, quando preenchidos. |
| Perfil associado a uma conta | Chave estrangeira e unicidade de `conta_ID` em `Perfil`. |
| Nome de local não repetido | Restrição `UNIQUE` sobre o nome do local. |
| Produto e local identificados no armazenamento | Chaves estrangeiras e campos obrigatórios. |
| Quantidade não negativa | Restrição `CHECK` na tabela `Armazenamento`. |
| Temperaturas coerentes | Restrição `CHECK` na tabela `LocalArmazenamento`, quando os dois limites estão definidos. |
| Datas da FDS coerentes | Restrição `CHECK` que impede uma data de revisão anterior à data de emissão. |
| Ordenação do par de incompatibilidade | Restrição `CHECK` que exige `produto_A_ID` inferior a `produto_B_ID`. |

As regras de unicidade são também importantes para evitar associações repetidas, como a duplicação de um produto no mesmo local de armazenamento ou a repetição do nome de uma lista dentro da mesma conta.

### 5.2. Validações executadas pelo backend

Nem todas as regras de negócio são implementadas através de restrições SQL.

O backend executa validações adicionais antes de efetuar determinadas operações. Entre elas encontram-se:

- Verificação das permissões da conta antes de operações administrativas;
- Validação dos dados recebidos nos pedidos da API;
- Verificação da hierarquia dos locais para evitar relações circulares;
- Tratamento e ordenação dos pares de produtos nas operações de incompatibilidade;
- Validação dos dados dos candidatos PubChem antes da sua integração no catálogo.

Esta divisão permite utilizar o MySQL para garantir a integridade estrutural e o backend para aplicar regras que dependem do contexto da operação.

A existência de uma validação no backend não significa que a mesma regra esteja necessariamente protegida por uma restrição equivalente na base de dados.

## 6. Procedimentos e funções armazenadas

A base de dados inclui duas procedures e duas functions armazenadas.

Estas rotinas permitem encapsular operações de consulta e contagem diretamente no MySQL.

### 6.1. Procedimentos armazenados

| Procedimento | Finalidade |
|---|---|
| `sp_pesquisar_produto` | Pesquisa produtos químicos através do termo fornecido, considerando o nome comum e o número CAS. |
| `sp_consultar_inventario_local` | Consulta os produtos e os respetivos registos de armazenamento associados a um local. |

A utilização de procedimentos armazenados permite agrupar consultas SQL com parâmetros de entrada e concentrar determinadas operações na própria base de dados.

### 6.2. Funções armazenadas

| Função | Finalidade |
|---|---|
| `fn_total_perigos` | Devolve o número de perigos associados a um produto. |
| `fn_total_fichas` | Devolve o número de FDS associadas a um produto. |

As funções devolvem valores calculados a partir dos registos existentes e podem ser utilizadas em consultas SQL.

**Nota:** o projeto não possui triggers implementados. As validações relacionadas com a hierarquia dos locais e com as incompatibilidades são tratadas através do backend e das restrições SQL existentes, não devendo ser atribuídas a triggers.

## 7. Integração de fontes externas

O ChemSafe utiliza ou prevê estruturas de suporte a diferentes fontes externas de informação química e regulamentar.

### 7.1. PubChem

O PubChem é utilizado como fonte de identificação e caracterização de substâncias químicas.

A aplicação permite pesquisar compostos e guardar os resultados como candidatos na tabela `CandidatoPubChem`.

Os candidatos passam por um processo de análise administrativa, com os seguintes estados:

- `pendente`: candidato ainda sem decisão;
- `aceite`: candidato aprovado;
- `rejeitado`: candidato recusado.

A separação entre candidatos e produtos do catálogo permite evitar a integração automática de dados externos sem análise prévia.

A tabela também contempla campos para conservar os dados originais recebidos, a decisão administrativa e a eventual associação ao produto criado ou selecionado no catálogo.

### 7.2. NIST

O projeto inclui operações de pesquisa no NIST e estruturas destinadas a associar identificadores e propriedades aos produtos químicos.

A tabela `ProdutoNIST` guarda a identificação e os dados gerais associados à fonte.

A tabela `PropriedadeNIST` permite representar propriedades adicionais, incluindo a respetiva unidade, fase, condições, método e referência.

Embora a estrutura esteja preparada para este tipo de informação, a importação de propriedades adicionais não se encontra implementada como funcionalidade completa. Por isso, não se deve confundir a existência da tabela com a existência de dados importados para todos os produtos.

### 7.3. ECHA

A integração com a ECHA contempla estruturas para guardar informação relacionada com três conjuntos regulamentares:

- Candidate List de substâncias SVHC;
- Lista de autorização, correspondente ao Anexo XIV;
- Lista de restrições, correspondente ao Anexo XVII.

As tabelas `ProdutoSVHC`, `ProdutoAutorizacao` e `ProdutoRestricao` permitem associar esta informação aos produtos do catálogo, conservando elementos como o nome da substância, identificadores EC e CAS, número de entrada, fonte e data de validação.

A existência destas estruturas e das operações de pesquisa ou importação não equivale a uma sincronização integral e automática com todas as bases de dados da ECHA.

### 7.4. CAMEO Chemicals

O CAMEO Chemicals, desenvolvido pela NOAA, é utilizado como fonte de informação sobre reatividade e compatibilidade química.

A informação é processada através de um ficheiro CSV e associada aos produtos existentes no catálogo.

A tabela `Incompatibilidade` permite registar a classificação proveniente da fonte, o motivo, o âmbito dos produtos envolvidos e o estado de validação.

São consideradas classificações como:

- `incompatible`;
- `caution`;
- `compatible`;
- `unknown`.

O estado de validação é independente da classificação da fonte. Assim, um registo pode ter uma classificação atribuída pela fonte e permanecer por verificar até ser analisado.

É também importante considerar o âmbito da informação original. Uma indicação relativa a uma solução ou mistura não deve ser automaticamente interpretada como aplicável à substância pura.

A informação de incompatibilidade tem uma finalidade de apoio à decisão e não deve ser confundida com uma validação experimental de todas as combinações possíveis.

## 8. Organização dos scripts SQL

Os scripts SQL do projeto encontram-se na pasta `database/scripts/`.

A sua organização separa a criação das tabelas principais, os dados de demonstração, as consultas e as estruturas complementares.

| Ficheiro | Finalidade |
|---|---|
| `01_Schema.sql` | Criação das 11 tabelas principais e respetivas relações. |
| `02_Dados_Teste.sql` | Inserção de dados destinados a demonstração e testes. |
| `03_Verificação.sql` | Consultas para verificar a estrutura e os dados da base de dados. |
| `04_Queries.sql` | Exemplos de consultas SQL sobre as tabelas do sistema. |
| `05_Procedures.sql` | Criação dos dois procedimentos armazenados. |
| `06_Functions.sql` | Criação das duas funções armazenadas. |
| `07_Validacoes_Backend.sql` | Consultas informativas sobre mecanismos de integridade e validações, sem criação de triggers. |
| `08_Importacao_PubChem.sql` | Criação da estrutura de candidatos PubChem. |
| `09_Compostos_Exemplo.sql` | Inserção opcional de compostos de demonstração. |
| `10_Dados_NIST.sql` | Criação das estruturas destinadas à associação de dados NIST. |
| `11_Estruturas_ECHA.sql` | Criação das estruturas de informação regulamentar ECHA. |
| `12_Referencias_Armazenamento.sql` | Criação da tabela de referências documentais dos locais. |

Os scripts devem ser executados respeitando as dependências entre tabelas. Os ficheiros destinados à inserção de dados de demonstração não devem ser executados indiscriminadamente sobre uma base de dados já preenchida.

Os comandos `CREATE TABLE IF NOT EXISTS` permitem evitar a tentativa de recriação de tabelas existentes, mas não atualizam automaticamente estruturas antigas. Quando existem diferenças entre a estrutura instalada e a definição de um script, é necessário realizar uma migração controlada.

## 9. Estado da implementação e limitações conhecidas

A estrutura da base de dados foi desenvolvida de forma incremental, acompanhando a evolução das funcionalidades do ChemSafe.

Por esse motivo, é importante distinguir a estrutura atualmente instalada, os scripts de criação e as funcionalidades efetivamente implementadas no backend.

### 9.1. Diferença na chave única de Incompatibilidade

Na estrutura atualmente instalada, a combinação `produto_A_ID` e `produto_B_ID` possui uma restrição de unicidade.

A definição presente no script de criação do esquema inclui também o campo `fonte` na combinação única.

Esta diferença significa que a base de dados instalada não permite guardar várias entradas para o mesmo par de produtos, mesmo quando provenientes de fontes diferentes, enquanto a definição do script prevê essa possibilidade.

Esta divergência deve ser resolvida através de uma migração controlada, após verificação de duplicados e cópia de segurança.

### 9.2. Integração PubChem

A tabela `CandidatoPubChem` utiliza o campo `pubchem_CID` para identificar o composto na fonte externa.

Foi identificada uma inconsistência no backend, onde existem referências aos identificadores `pubchem_CID` e `pubchem_ID`. Esta diferença deve ser corrigida para garantir a compatibilidade entre as consultas da aplicação e a estrutura da tabela.

A tabela também contempla a identificação do administrador responsável pela decisão. O preenchimento efetivo desse campo deve ser assegurado nas operações de aprovação e rejeição.

### 9.3. Dados NIST

A estrutura NIST inclui as tabelas `ProdutoNIST` e `PropriedadeNIST`.

A pesquisa de informação NIST está disponível, mas a importação de propriedades adicionais não deve ser apresentada como plenamente implementada. A existência de uma tabela destinada a armazenar essas propriedades não demonstra que o respetivo processo de importação esteja operacional.

### 9.4. Alertas de incompatibilidade

A base de dados permite armazenar relações de compatibilidade e incompatibilidade, incluindo a respetiva classificação, fonte e estado de validação.

Contudo, a existência desses registos não significa que a aplicação implemente automaticamente todos os alertas necessários quando produtos são colocados no mesmo local de armazenamento.

A geração automática de alertas deve ser considerada uma funcionalidade distinta, que depende de lógica adicional no backend ou na aplicação.

### 9.5. Correspondência entre scripts e base de dados instalada

Os scripts SQL constituem a documentação da estrutura e dos mecanismos de criação, mas não substituem a verificação do esquema efetivamente instalado.

Devem ser mantidas cópias de segurança antes de qualquer migração e verificadas as diferenças entre as definições SQL e as tabelas existentes.

## 10. Segurança e manutenção

A ligação à base de dados é configurada através das variáveis de ambiente definidas no ficheiro `backend/.env`.

Este ficheiro contém credenciais e informação sensível, pelo que não deve ser publicado no repositório Git.

A autenticação dos utilizadores é realizada através de JWT. O backend verifica a identidade e o papel da conta antes de permitir operações protegidas.

A autorização administrativa é aplicada no servidor, evitando que a simples ocultação de opções na interface seja considerada uma medida suficiente de segurança.

A manutenção da base de dados deve incluir:

- Cópias de segurança regulares;
- Verificação da integridade das relações;
- Controlo das alterações ao esquema;
- Atualização dos scripts SQL e da documentação;
- Verificação da origem e atualidade da informação externa;
- Validação das operações de importação e aprovação de dados.

## 11. Considerações finais

A base de dados do ChemSafe organiza a informação necessária à consulta e gestão de substâncias químicas, perigos, documentação de segurança, incompatibilidades e armazenamento.

A separação entre tabelas principais e complementares permite manter um modelo relacional organizado e acomodar informação proveniente de diferentes fontes externas.

A utilização de chaves primárias, chaves estrangeiras, restrições de unicidade e verificações de integridade contribui para a consistência dos dados. As regras que dependem do contexto das operações são complementadas por validações no backend.

Por fim, a manutenção da correspondência entre o esquema SQL, a estrutura instalada e a implementação da aplicação é essencial para garantir a fiabilidade e a evolução do sistema.

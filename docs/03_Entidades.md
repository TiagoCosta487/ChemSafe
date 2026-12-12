# Entidades e Modelo de Dados do ChemSafe

## 1. Introdução

A base de dados do ChemSafe utiliza o modelo relacional do MySQL para organizar a informação relativa às contas, produtos químicos, perigos, documentação de segurança, incompatibilidades, listas e armazenamento.

O modelo foi dividido em entidades principais e estruturas complementares. As entidades principais representam as funcionalidades centrais da aplicação. As estruturas complementares suportam a integração ou o registo de informação proveniente de fontes externas.

O modelo conceptual prevê 18 tabelas funcionais:
- 11 entidades principais;
- 7 estruturas complementares.

A existência de uma tabela no modelo não significa, por si só, que exista uma integração externa totalmente operacional. O estado de cada integração deve ser considerado separadamente.

## 2. Identificação das entidades

### Entidades principais

1. Conta
2. Perfil
3. ProdutoQuimico
4. Lista
5. ListaProduto
6. Perigo
7. ProdutoPerigo
8. LocalArmazenamento
9. Armazenamento
10. FichaSeguranca
11. Incompatibilidade

### Estruturas complementares

12. CandidatoPubChem
13. ProdutoNIST
14. PropriedadeNIST
15. ProdutoSVHC
16. ProdutoAutorizacao
17. ProdutoRestricao
18. ReferenciaArmazenamento

## 3. Descrição das entidades

### 3.1. Conta

Representa uma conta registada no ChemSafe.

A conta contém os dados necessários à autenticação e à identificação do papel do utilizador.

Principais atributos:
- `conta_ID` – identificador único da conta;
- `email` – endereço de email utilizado para identificar a conta;
- `password_hash` – hash da palavra-passe;
- `papel` – papel da conta, utilizador ou administrador;
- `data_criacao` – data de criação da conta.

Cada conta possui um perfil associado e pode ter várias listas pessoais.

### 3.2. Perfil

Contém as informações de apresentação e preferências associadas a uma conta.

Principais atributos:
- `perfil_ID` – identificador do perfil;
- `conta_ID` – conta a que pertence;
- `nome_utilizador` – nome apresentado na aplicação;
- `avatar` – referência opcional para um avatar;
- `idioma` – idioma selecionado.

Cada perfil pertence a uma única conta.

### 3.3. ProdutoQuimico

Representa uma substância química do catálogo principal.

O catálogo procura representar substâncias químicas individuais, e não produtos comerciais ou preparações genéricas. Quando a informação de uma FDS corresponde a uma solução ou mistura, essa diferença deve ficar registada na própria FDS.

Principais atributos:
- `produto_ID` – identificador interno;
- `nome_comum` – nome pelo qual a substância é conhecida;
- `nome_IUPAC` – designação segundo a nomenclatura IUPAC, quando disponível;
- `CAS` – número de identificação CAS, quando aplicável;
- `pubchem_ID` – identificador da substância no PubChem, quando disponível;
- `formula_quimica` – fórmula molecular;
- `massa_molar` – massa molar;
- `massa_volumica` – massa volúmica ou densidade, quando disponível;
- `estado_fisico` – sólido, líquido ou gasoso;
- `ativo` – indica se o produto está ativo no catálogo.

Um produto pode estar associado a perigos, FDS, incompatibilidades, registos de armazenamento e listas.

### 3.4. Lista

Representa uma lista pessoal criada por um utilizador.

Principais atributos:
- `lista_ID` – identificador da lista;
- `conta_ID` – conta proprietária;
- `nome` – nome da lista;
- `descricao` – descrição opcional;
- `data_criacao` – data de criação;
- `cor` – cor escolhida para a lista.

Cada lista pertence a uma conta e pode conter vários produtos.

### 3.5. ListaProduto

Tabela de associação entre listas e produtos.

Permite representar a relação muitos-para-muitos entre `Lista` e `ProdutoQuimico`.

Principais atributos:
- `lista_ID` – lista associada;
- `produto_ID` – produto incluído;
- `data_adicao` – data em que o produto foi adicionado.

A combinação de `lista_ID` e `produto_ID` identifica a associação.

### 3.6. Perigo

Representa uma categoria de perigo do sistema GHS/CLP.

Principais atributos:
- `perigo_ID` – identificador do perigo;
- `codigo_H` – código de advertência de perigo;
- `classe_perigo` – classe de perigo;
- `categoria_perigo` – categoria dentro da classe;
- `pictograma_GHS` – pictograma associado, quando aplicável;
- `palavra_sinal` – palavra-sinal;
- `descricao` – descrição do perigo.

A entidade contém a informação geral do perigo. A sua associação a uma substância é feita através de `ProdutoPerigo`.

### 3.7. ProdutoPerigo

Associa produtos químicos aos perigos aplicáveis.

Principais atributos:
- `produtoPerigo_ID` – identificador da associação;
- `produto_ID` – produto químico;
- `perigo_ID` – perigo associado;
- `classe_perigo` – classe registada para a associação;
- `categoria_perigo` – categoria registada;
- `tipo_classificacao` – natureza ou origem da classificação;
- `fonte` – fonte documental;
- `ATP` – referência à adaptação ao progresso técnico, quando aplicável;
- `data_inicio` – início de aplicação, quando conhecido;
- `data_fim` – fim de aplicação, quando conhecido;
- `data_validacao` – data de validação registada.

Esta entidade permite associar vários perigos a um produto e reutilizar os mesmos códigos de perigo em diferentes produtos.

A classificação de uma substância pode depender da concentração, forma física, pureza, fornecedor e enquadramento regulamentar. Por isso, a fonte e o tipo de classificação são importantes.

### 3.8. LocalArmazenamento

Representa um local físico onde podem existir produtos químicos.

Os locais podem ser organizados hierarquicamente, por exemplo, um laboratório pode conter armários ou zonas de armazenamento.

Principais atributos:
- `local_ID` – identificador do local;
- `nome` – nome do local;
- `tipo_local` – tipo de espaço;
- `capacidade_maxima` – capacidade máxima registada;
- `temperatura_min` – temperatura mínima indicada;
- `temperatura_max` – temperatura máxima indicada;
- `descricao` – descrição do local;
- `local_pai_ID` – local hierarquicamente superior;
- `unidade_capacidade` – unidade utilizada para a capacidade.

A relação hierárquica é autorreferenciada: um local pode ter um local pai e pode conter outros locais.

### 3.9. Armazenamento

Regista a associação entre um produto químico e um local de armazenamento.

Principais atributos:
- `armazenamento_ID` – identificador do registo;
- `produto_ID` – produto armazenado;
- `local_ID` – local onde se encontra;
- `quantidade` – quantidade registada;
- `unidade` – unidade da quantidade;
- `data_registo` – data de criação do registo;
- `data_validade` – data de validade, quando aplicável.

A combinação entre produto e local é única na estrutura SQL de referência. Assim, para o mesmo produto e local, existe um registo de armazenamento que representa a quantidade aí registada.

### 3.10. FichaSeguranca

Representa uma Ficha de Dados de Segurança associada a um produto químico.

A FDS contém informação importante sobre perigos, manuseamento, armazenamento e medidas de emergência.

A implementação atual do backend trabalha também com a aplicabilidade da ficha, para distinguir a informação relativa à substância pura de documentos relativos a soluções ou misturas.

Campos utilizados pelo backend:
- `ficha_ID` – identificador da ficha;
- `produto_ID` – produto associado;
- `versao` – versão do documento;
- `data_emissao` – data de emissão;
- `data_revisao` – data da revisão;
- `idioma` – idioma do documento;
- `fornecedor` – entidade responsável pelo documento;
- `documento` – localização ou referência do ficheiro;
- `ambito_aplicacao` – substância pura, solução, mistura ou âmbito não determinado;
- `concentracao` – concentração, quando aplicável;
- `unidade_concentracao` – unidade da concentração;
- `pureza` – pureza indicada;
- `forma_apresentacao` – forma de apresentação do produto;
- `estado_validacao` – estado de validação;
- `url_fonte` – endereço da fonte original;
- `observacoes_aplicabilidade` – notas sobre a aplicabilidade da ficha.

A informação de aplicabilidade é importante porque uma FDS de uma solução não deve ser automaticamente interpretada como se descrevesse a substância pura.

**Nota de coerência:** os campos de aplicabilidade acima são utilizados pelo backend atual, mas não estão todos presentes na definição original de `FichaSeguranca` em `01_Schema.sql`. O script de criação necessita de revisão antes de ser considerado uma representação completa da estrutura atual.

### 3.11. Incompatibilidade

Regista uma relação de incompatibilidade entre dois produtos químicos.

Principais atributos utilizados pelo backend:
- `incompatibilidade_ID` – identificador do registo;
- `produto_A_ID` – primeiro produto;
- `produto_B_ID` – segundo produto;
- `motivo` – descrição da incompatibilidade;
- `fonte` – fonte da informação;
- `data_validacao` – data de validação, quando disponível;
- `classificacao_fonte` – classificação indicada pela fonte;
- `ambito_produto_A` – âmbito ou forma do primeiro produto;
- `ambito_produto_B` – âmbito ou forma do segundo produto;
- `estado_validacao` – estado de validação do registo.

A classificação pode distinguir situações como incompatibilidade, precaução ou compatibilidade, de acordo com os valores aceites pela implementação e pela fonte.

O registo de uma incompatibilidade não constitui uma avaliação química independente do sistema.

**Nota de coerência:** os campos `classificacao_fonte`, `ambito_produto_A`, `ambito_produto_B` e `estado_validacao` são utilizados pelo backend atual, mas não constam todos da definição original da tabela em `01_Schema.sql`.

## 4. Estruturas complementares

### 4.1. CandidatoPubChem

Armazena substâncias encontradas através da pesquisa no PubChem que ainda não foram integradas no catálogo principal.

Principais atributos:
- `candidato_ID`;
- `pubchem_CID`;
- `nome_comum`;
- `nome_IUPAC`;
- `CAS`;
- `formula_quimica`;
- `massa_molar`;
- `massa_volumica`;
- `estado_fisico`;
- `estado`;
- `motivo_rejeicao`;
- `administrador_ID`;
- `data_decisao`;
- `produto_ID`;
- `data_consulta`;
- `ultima_atualizacao`;
- `dados_originais`.

O estado do candidato pode ser pendente, aceite ou rejeitado.

A tabela permite manter a informação recebida da fonte e registar a decisão administrativa.

### 4.2. ProdutoNIST

Associa um produto do catálogo a um registo de referência NIST.

Principais atributos:
- `nist_ID`;
- `produto_ID`;
- `identificador_NIST`;
- `nome_NIST`;
- `formula_NIST`;
- `massa_molar_NIST`;
- `inchi`;
- `inchikey`;
- `url_fonte`;
- `data_consulta`;
- `data_importacao`.

Cada produto pode ter um registo principal NIST.

### 4.3. PropriedadeNIST

Armazena propriedades adicionais associadas a um registo de `ProdutoNIST`.

Principais atributos:
- `propriedade_NIST_ID`;
- `nist_ID`;
- `secao`;
- `propriedade`;
- `valor`;
- `unidade`;
- `fase`;
- `condicoes`;
- `metodo`;
- `referencia`;
- `comentario`.

A tabela foi prevista para guardar propriedades complementares. A sua existência não significa que existam atualmente propriedades importadas para todos os produtos.

### 4.4. ProdutoSVHC

Regista a associação de um produto a informação relativa a substâncias que suscitam elevada preocupação (SVHC), no contexto regulamentar da ECHA.

Principais atributos:
- `produtoSVHC_ID`;
- `produto_ID`;
- `nome_substancia`;
- `numero_EC`;
- `CAS`;
- `data_inclusao`;
- `motivo_inclusao`;
- `decisao_url`;
- `fonte`;
- `data_validacao`.

### 4.5. ProdutoAutorizacao

Regista informação relativa a substâncias sujeitas a autorização.

Principais atributos:
- `produtoAutorizacao_ID`;
- `produto_ID`;
- `nome_substancia`;
- `descricao`;
- `numero_EC`;
- `CAS`;
- `numero_entrada`;
- `ultima_data_pedido`;
- `data_sunset`;
- `motivo_inclusao`;
- `fonte`;
- `data_validacao`.

### 4.6. ProdutoRestricao

Regista informação relativa a substâncias sujeitas a restrições.

Principais atributos:
- `produtoRestricao_ID`;
- `produto_ID`;
- `nome_substancia`;
- `descricao`;
- `numero_EC`;
- `CAS`;
- `numero_entrada`;
- `condicoes_url`;
- `fonte`;
- `data_validacao`.

### 4.7. ReferenciaArmazenamento

Guarda referências documentais associadas a locais de armazenamento.

Principais atributos:
- `referencia_ID`;
- `local_ID`;
- `entidade`;
- `titulo`;
- `url`;
- `secao`;
- `recomendacao`;
- `data_consulta`.

Esta entidade permite associar recomendações e referências documentais aos locais, mantendo a origem da informação.

## 5. Relações e cardinalidades

As principais relações do modelo são:

| Relação | Cardinalidade | Descrição |
|---|---|---|
| Conta – Perfil | 1:1 | Cada conta possui um perfil. |
| Conta – Lista | 1:N | Uma conta pode criar várias listas. |
| Lista – ProdutoQuimico | N:N | Uma lista pode conter vários produtos e um produto pode estar em várias listas. |
| ProdutoQuimico – ProdutoPerigo | 1:N | Um produto pode ter vários perigos associados. |
| Perigo – ProdutoPerigo | 1:N | Um perigo pode estar associado a vários produtos. |
| ProdutoQuimico – Armazenamento | 1:N | Um produto pode ter registos em diferentes locais. |
| LocalArmazenamento – Armazenamento | 1:N | Um local pode conter vários produtos. |
| ProdutoQuimico – FichaSeguranca | 1:N | Um produto pode ter várias FDS. |
| ProdutoQuimico – Incompatibilidade | 1:N | Um produto pode participar em várias incompatibilidades. |
| LocalArmazenamento – LocalArmazenamento | 1:N | Um local pode conter sublocais. |
| ProdutoQuimico – ProdutoNIST | 1:0..1 | Um produto pode ter um registo principal NIST. |
| ProdutoNIST – PropriedadeNIST | 1:N | Um registo NIST pode conter várias propriedades. |
| ProdutoQuimico – ProdutoSVHC | 1:N | Um produto pode ter vários registos SVHC. |
| ProdutoQuimico – ProdutoAutorizacao | 1:N | Um produto pode ter vários registos de autorização. |
| ProdutoQuimico – ProdutoRestricao | 1:N | Um produto pode ter vários registos de restrição. |
| LocalArmazenamento – ReferenciaArmazenamento | 1:N | Um local pode ter várias referências documentais. |

A relação entre `ProdutoQuimico` e `Incompatibilidade` é especial, porque a tabela contém duas chaves estrangeiras para a mesma entidade: uma para o produto A e outra para o produto B.

## 6. Integridade e restrições

O modelo utiliza:
- Chaves primárias para identificar os registos;
- Chaves estrangeiras para garantir relações válidas;
- Restrições de unicidade para evitar duplicações;
- Restrições de domínio para limitar valores;
- Triggers para validar determinadas regras adicionais.

A estrutura de armazenamento impede quantidades negativas e a estrutura de locais inclui uma verificação das temperaturas mínima e máxima.

A tabela `ListaProduto` utiliza uma chave primária composta, evitando que o mesmo produto seja adicionado repetidamente à mesma lista.

A tabela `Incompatibilidade` deve manter apenas uma representação de cada par de produtos, independentemente da ordem.

## 7. Observação sobre a versão dos scripts SQL

O ficheiro `01_Schema.sql` cria as 11 entidades principais numa versão inicial do modelo.

As estruturas complementares são criadas por scripts posteriores:
- `08_Importacao_PubChem.sql`;
- `10_Dados_NIST.sql`;
- `11_Estruturas_ECHA.sql`;
- `12_Referencias_Armazenamento.sql`.

Contudo, a definição inicial de `FichaSeguranca` e `Incompatibilidade` não contém todos os campos utilizados atualmente pelo backend.

Por esse motivo, o conjunto de scripts não deve ser considerado, sem revisão, uma reprodução exata da estrutura da base de dados atualmente utilizada pela aplicação.

Esta diferença deve ser resolvida numa revisão própria dos scripts SQL, sem executar alterações diretamente na base de dados em funcionamento.
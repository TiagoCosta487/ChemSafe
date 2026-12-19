
# 6. Classes do Sistema

## 6.1. Introdução

O modelo de classes representa os principais conceitos do domínio do ChemSafe, os seus atributos, responsabilidades e relações.

O modelo é constituído por **18 classes**, divididas em:

- 11 classes principais, correspondentes às entidades centrais do sistema.
- 7 classes auxiliares, destinadas à integração e organização de informação complementar.

A classe `ProdutoQuimico` ocupa uma posição central, uma vez que se relaciona com a informação de segurança, armazenamento, listas pessoais e fontes externas.

O modelo de classes representa os conceitos e responsabilidades do domínio, não correspondendo necessariamente à implementação literal de classes de programação no código JavaScript.

## 6.2. Classes principais

| Classe | Responsabilidade |
|---|---|
| Conta | Identificar uma conta, permitir a autenticação e definir o papel e as permissões. |
| Perfil | Guardar o nome apresentado, o avatar e o idioma. |
| ProdutoQuimico | Identificar uma substância e disponibilizar os seus dados físico-químicos. |
| Lista | Organizar produtos, pertencer a uma conta e permitir personalização. |
| ListaProduto | Associar produtos às listas e evitar associações repetidas. |
| Perigo | Descrever classificações de perigo GHS/CLP reutilizáveis. |
| ProdutoPerigo | Associar produtos a perigos e registar a origem e validação da classificação. |
| LocalArmazenamento | Representar espaços físicos e as respetivas hierarquias. |
| Armazenamento | Registar a presença de produtos em locais e as respetivas quantidades. |
| FichaSeguranca | Guardar os dados das FDS, o âmbito de aplicação e a validação. |
| Incompatibilidade | Registar relações documentadas entre dois produtos químicos. |

### 6.2.1. Conta

**Atributos principais:**
- `conta_ID`
- `email`
- `password_hash`
- `papel`
- `data_criacao`

**Responsabilidades:**
- Representar a identidade de um utilizador.
- Permitir a autenticação.
- Definir o papel da conta.
- Controlar o acesso às funcionalidades administrativas.

### 6.2.2. Perfil

**Atributos principais:**
- `perfil_ID`
- `conta_ID`
- `nome_utilizador`
- `avatar`
- `idioma`

**Responsabilidades:**
- Guardar os dados de apresentação.
- Permitir a personalização do idioma.
- Associar as preferências à respetiva conta.

### 6.2.3. ProdutoQuimico

**Atributos principais:**
- `produto_ID`
- `nome_comum`
- `nome_IUPAC`
- `CAS`
- `pubchem_ID`
- `formula_quimica`
- `massa_molar`
- `massa_volumica`
- `estado_fisico`
- `ativo`

**Responsabilidades:**
- Representar uma substância química.
- Disponibilizar informação de identificação.
- Guardar propriedades físico-químicas.
- Servir de referência às entidades de segurança, armazenamento e listas.

### 6.2.4. Lista

**Atributos principais:**
- `lista_ID`
- `conta_ID`
- `nome`
- `descricao`
- `data_criacao`
- `cor`

**Responsabilidades:**
- Representar uma lista pessoal.
- Identificar a conta proprietária.
- Organizar produtos químicos.
- Permitir a personalização visual.

### 6.2.5. ListaProduto

**Atributos principais:**
- `lista_ID`
- `produto_ID`
- `data_adicao`

**Responsabilidades:**
- Concretizar a relação N:N entre listas e produtos.
- Registar a data de associação.
- Impedir a duplicação de um produto na mesma lista.

### 6.2.6. Perigo

**Atributos principais:**
- `perigo_ID`
- `codigo_H`
- `classe_perigo`
- `categoria_perigo`
- `pictograma_GHS`
- `palavra_sinal`
- `descricao`

**Responsabilidades:**
- Representar classificações de perigo GHS/CLP.
- Disponibilizar informação reutilizável.
- Permitir a associação de um perigo a diferentes substâncias.

### 6.2.7. ProdutoPerigo

**Atributos principais:**
- `produtoPerigo_ID`
- `produto_ID`
- `perigo_ID`
- `classe_perigo`
- `categoria_perigo`
- `tipo_classificacao`
- `fonte`
- `ATP`
- `data_inicio`
- `data_fim`
- `estado_validacao`

**Responsabilidades:**
- Associar substâncias a classificações de perigo.
- Registar a fonte documental.
- Conservar o contexto da classificação.
- Registar o estado de validação.

### 6.2.8. LocalArmazenamento

**Atributos principais:**
- `local_ID`
- `nome`
- `tipo_local`
- `capacidade_maxima`
- `unidade_capacidade`
- `temperatura_min`
- `temperatura_max`
- `descricao`
- `local_pai_ID`

**Responsabilidades:**
- Representar os espaços físicos.
- Organizar os locais hierarquicamente.
- Definir características e condições de armazenamento.

### 6.2.9. Armazenamento

**Atributos principais:**
- `armazenamento_ID`
- `produto_ID`
- `local_ID`
- `quantidade`
- `unidade`
- `validade`

**Responsabilidades:**
- Associar substâncias a locais.
- Registar quantidades.
- Manter a informação do inventário.
- Permitir a consulta da localização dos produtos.

### 6.2.10. FichaSeguranca

**Atributos principais:**
- `ficha_ID`
- `produto_ID`
- `ambito_aplicacao`
- `concentracao`
- `unidade_concentracao`
- `pureza`
- `forma_apresentacao`
- `estado_validacao`
- `url_fonte`
- `data_consulta`
- `validada_por`
- `data_validacao`
- `versao_anterior_ID`

**Responsabilidades:**
- Associar FDS a substâncias.
- Identificar o âmbito de aplicação.
- Conservar a concentração e pureza quando aplicáveis.
- Registar a validação administrativa.
- Permitir a conservação do histórico de versões.

### 6.2.11. Incompatibilidade

**Atributos principais:**
- `incompatibilidade_ID`
- `produto_A_ID`
- `produto_B_ID`
- `motivo`
- `fonte`
- `data_validacao`
- `classificacao_fonte`
- `ambito_produto_A`
- `ambito_produto_B`
- `estado_validacao`

**Responsabilidades:**
- Relacionar dois produtos distintos.
- Registar a classificação indicada pela fonte.
- Conservar o motivo e a origem da informação.
- Permitir a validação administrativa.

## 6.3. Classes auxiliares

As classes auxiliares permitem representar dados externos e documentais sem misturar toda a informação com as entidades centrais.

| Classe | Responsabilidade |
|---|---|
| CandidatoPubChem | Reter os dados obtidos no PubChem até à decisão administrativa e associá-los ao produto criado, quando aprovados. |
| ProdutoNIST | Associar um produto químico à informação geral do NIST. |
| PropriedadeNIST | Registar propriedades adicionais, incluindo valor, unidade, fase e condições. |
| ProdutoSVHC | Registar informação sobre substâncias que suscitam elevada preocupação. |
| ProdutoAutorizacao | Representar informação sobre substâncias sujeitas a autorização. |
| ProdutoRestricao | Representar informação sobre substâncias abrangidas por restrições. |
| ReferenciaArmazenamento | Guardar referências documentais e recomendações associadas a locais. |

Estas classes foram previstas para permitir a integração progressiva de informação externa e aumentar a rastreabilidade dos dados.

## 6.4. Relações entre classes

As principais relações do modelo são apresentadas na tabela seguinte.

| Relação | Cardinalidade | Descrição |
|---|---|---|
| Conta – Perfil | 1:1 | Uma conta possui um único perfil. |
| Conta – Lista | 1:N | Uma conta pode possuir várias listas. |
| Lista – ListaProduto | 1:N | Uma lista pode ter várias associações a produtos. |
| ProdutoQuimico – ListaProduto | 1:N | Um produto pode surgir em várias listas. |
| ProdutoQuimico – ProdutoPerigo | 1:N | Um produto pode ter várias classificações associadas. |
| Perigo – ProdutoPerigo | 1:N | Um perigo pode estar associado a vários produtos. |
| ProdutoQuimico – FichaSeguranca | 1:N | Uma substância pode possuir várias FDS. |
| ProdutoQuimico – Armazenamento | 1:N | Uma substância pode ter vários registos de armazenamento. |
| LocalArmazenamento – Armazenamento | 1:N | Um local pode conter vários registos de armazenamento. |
| LocalArmazenamento – LocalArmazenamento | 1:N | Um local pode conter outros locais subordinados. |
| ProdutoQuimico – Incompatibilidade | 1:N | Um produto pode participar em várias incompatibilidades. |

A classe Incompatibilidade possui duas associações distintas com ProdutoQuimico, correspondentes ao produto A e ao produto B.

As classes associativas ListaProduto, ProdutoPerigo e Armazenamento concretizam relações muitos-para-muitos entre as respetivas classes principais.

## 6.5. Tipos enumerados

Alguns atributos do modelo possuem conjuntos fechados de valores.

| Atributo | Valores possíveis |
|---|---|
| Conta.papel | `utilizador`, `administrador` |
| Perfil.idioma | `pt`, `en`, `es` |
| ProdutoQuimico.estado_fisico | `solido`, `liquido`, `gasoso` |
| ProdutoPerigo.estado_validacao | `por_verificar`, `validada`, `rejeitada` |
| FichaSeguranca.ambito_aplicacao | `substancia_pura`, `solucao`, `mistura`, `nao_determinado` |
| FichaSeguranca.estado_validacao | `por_verificar`, `validada`, `rejeitada` |
| Incompatibilidade.estado_validacao | `por_verificar`, `validada`, `rejeitada` |
| Incompatibilidade.classificacao_fonte | `incompatible`, `caution`, `compatible`, `unknown` |

## 6.6. Regras de negócio relevantes

O modelo de classes deve respeitar as seguintes regras:

1. Uma conta possui um perfil e pode criar várias listas.
2. Cada lista pertence exclusivamente a uma conta.
3. Um produto não pode ser repetido na mesma lista.
4. Uma incompatibilidade deve envolver dois produtos diferentes.
5. Um par de incompatibilidade não pode ser duplicado por inversão da ordem.
6. Cada FDS deve identificar o seu âmbito de aplicação.
7. A informação de segurança deve conservar a respetiva fonte.
8. A hierarquia dos locais não pode conter ciclos.
9. As quantidades de armazenamento não podem ser negativas.
10. A ausência de uma incompatibilidade registada não representa compatibilidade confirmada.

## 6.7. Considerações finais

O modelo de classes permite representar de forma estruturada os principais conceitos do ChemSafe e as relações existentes entre eles.

A separação entre classes principais e auxiliares facilita a manutenção do modelo e permite acrescentar informação externa sem comprometer a organização das entidades centrais.

O modelo constitui uma representação conceptual do domínio e serve de referência à implementação da base de dados relacional e da lógica de negócio.

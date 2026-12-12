# Classes do ChemSafe

## 1. Introdução

O modelo de classes do ChemSafe representa os principais conceitos da aplicação e as relações entre eles.

A modelação acompanha a separação entre contas, produtos químicos, informação de segurança, listas pessoais, armazenamento e integração de fontes externas.

As classes principais correspondem às entidades centrais do sistema. As classes auxiliares representam informação complementar ou processos específicos.

## 2. Classes principais

### Conta
Representa uma conta registada.
- conta_ID
- email
- password_hash
- papel
- data_criacao

Responsabilidades:
- Identificar a conta;
- Permitir a autenticação;
- Definir o papel e as permissões.

### Perfil
Representa os dados de apresentação e preferências da conta.
- perfil_ID
- conta_ID
- nome_utilizador
- avatar
- idioma

Responsabilidades:
- Guardar o nome apresentado;
- Guardar as preferências disponíveis.

### ProdutoQuimico
Representa uma substância química do catálogo.
- produto_ID
- nome_comum
- nome_IUPAC
- CAS
- pubchem_ID
- formula_quimica
- massa_molar
- massa_volumica
- estado_fisico
- ativo

Responsabilidades:
- Identificar uma substância;
- Disponibilizar os seus dados físico-químicos;
- Servir de elemento central para as restantes relações.

### Lista
Representa uma lista pessoal.
- lista_ID
- conta_ID
- nome
- descricao
- data_criacao
- cor

Responsabilidades:
- Organizar produtos;
- Pertencer a uma conta;
- Permitir a personalização da lista.

### ListaProduto
Representa a associação entre uma lista e um produto.
- lista_ID
- produto_ID
- data_adicao

Responsabilidades:
- Associar produtos às listas;
- Evitar associações repetidas.

### Perigo
Representa uma classificação de perigo GHS/CLP.
- perigo_ID
- codigo_H
- classe_perigo
- categoria_perigo
- pictograma_GHS
- palavra_sinal
- descricao

Responsabilidades:
- Descrever um perigo;
- Disponibilizar informação reutilizável por vários produtos.

### ProdutoPerigo
Associa um produto a um perigo.
- produtoPerigo_ID
- produto_ID
- perigo_ID
- classe_perigo
- categoria_perigo
- tipo_classificacao
- fonte
- ATP
- data_inicio
- data_fim
- data_validacao

Responsabilidades:
- Registar os perigos associados a um produto;
- Guardar a origem e o contexto da classificação.

### LocalArmazenamento
Representa um local físico.
- local_ID
- nome
- tipo_local
- capacidade_maxima
- temperatura_min
- temperatura_max
- descricao
- local_pai_ID
- unidade_capacidade

Responsabilidades:
- Organizar os espaços de armazenamento;
- Permitir hierarquias entre locais.

### Armazenamento
Representa a presença de um produto num local.
- armazenamento_ID
- produto_ID
- local_ID
- quantidade
- unidade
- data_registo
- data_validade

Responsabilidades:
- Registar quantidades;
- Associar produtos a locais;
- Permitir a consulta do inventário.

### FichaSeguranca
Representa uma Ficha de Dados de Segurança associada a um produto.
- ficha_ID
- produto_ID
- versao
- data_emissao
- data_revisao
- idioma
- fornecedor
- documento
- ambito_aplicacao
- concentracao
- unidade_concentracao
- pureza
- forma_apresentacao
- estado_validacao
- url_fonte
- observacoes_aplicabilidade

Responsabilidades:
- Guardar os metadados da FDS;
- Identificar o âmbito de aplicação;
- Permitir a consulta do documento;
- Registar o estado de validação.

### Incompatibilidade
Representa uma relação documentada entre dois produtos.
- incompatibilidade_ID
- produto_A_ID
- produto_B_ID
- motivo
- fonte
- data_validacao
- classificacao_fonte
- ambito_produto_A
- ambito_produto_B
- estado_validacao

Responsabilidades:
- Registar a classificação e o motivo;
- Identificar a fonte;
- Permitir a consulta de incompatibilidades;
- Apoiar a apresentação de alertas informativos.

## 3. Classes auxiliares

### CandidatoPubChem
Representa uma substância obtida através de pesquisa no PubChem que aguarda análise administrativa.

Inclui os dados químicos recebidos, o estado do processo, a decisão administrativa e a ligação ao produto criado após aprovação.

### ProdutoNIST
Representa a associação entre um produto e a informação geral identificada no NIST.

### PropriedadeNIST
Representa uma propriedade adicional associada a um registo NIST, incluindo valor, unidade, fase e condições.

### ProdutoSVHC
Representa informação regulamentar relativa a substâncias SVHC associadas a um produto.

### ProdutoAutorizacao
Representa informação sobre substâncias sujeitas a autorização.

### ProdutoRestricao
Representa informação sobre substâncias abrangidas por restrições.

### ReferenciaArmazenamento
Representa uma referência documental ou recomendação associada a um local de armazenamento.

## 4. Relações principais

- Uma Conta possui um Perfil.
- Uma Conta pode criar várias Listas.
- Uma Lista pode conter vários ProdutosQuimicos através de ListaProduto.
- Um ProdutoQuimico pode ter vários registos ProdutoPerigo.
- Um Perigo pode estar associado a vários produtos.
- Um ProdutoQuimico pode ter várias FichasSeguranca.
- Um ProdutoQuimico pode participar em várias Incompatibilidades.
- Um ProdutoQuimico pode ter vários registos de Armazenamento.
- Um LocalArmazenamento pode conter vários registos de Armazenamento.
- Um LocalArmazenamento pode conter outros locais.
- Um ProdutoQuimico pode estar associado a um registo ProdutoNIST.
- Um ProdutoNIST pode possuir várias PropriedadesNIST.
- Um ProdutoQuimico pode ter registos regulamentares ECHA.
- Um LocalArmazenamento pode ter várias ReferenciasArmazenamento.

## 5. Relação com a implementação

As classes representam os conceitos do domínio e as responsabilidades da aplicação. O backend implementa as operações sobre estes conceitos através das rotas e serviços de acesso à base de dados.

O frontend apresenta os dados e permite executar as operações autorizadas.

A estrutura SQL constitui a representação física dos dados. Como a implementação evoluiu ao longo do desenvolvimento, o diagrama de classes e os scripts SQL devem ser mantidos coerentes com os campos efetivamente utilizados pelo backend.

## 6. Considerações finais

O modelo de classes permite compreender a organização lógica do ChemSafe e a relação entre os seus principais elementos.

A separação entre classes principais e auxiliares facilita a compreensão do sistema e permite acrescentar novas fontes de informação sem alterar o conceito central de produto químico.
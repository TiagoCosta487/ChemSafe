# 07 — Base de Dados

## 1. Introdução

A base de dados do ChemSafe é responsável por armazenar e organizar a informação necessária ao funcionamento da aplicação. Inclui dados relativos a contas, produtos químicos, perigos, fichas de segurança, locais de armazenamento, inventário, incompatibilidades e listas pessoais.

Foi desenvolvida em MySQL, permitindo estruturar a informação em tabelas relacionadas entre si e aplicar restrições que ajudam a manter a consistência dos dados.

## 2. Tecnologia utilizada

O sistema de gestão de base de dados utilizado é o **MySQL**. A criação, consulta e gestão da estrutura foram realizadas através do **MySQL Workbench**, enquanto os scripts SQL permitem definir as tabelas, relações, restrições e outros elementos necessários.

A aplicação comunica com a base de dados através do backend, desenvolvido em Node.js. Esta separação permite que o frontend não aceda diretamente à base de dados, concentrando no backend a lógica de negócio e a validação das operações.

## 3. Organização da base de dados

A estrutura atual é composta por **18 tabelas**, divididas entre 11 tabelas principais e 7 tabelas auxiliares.

As tabelas principais suportam as funcionalidades centrais da aplicação:

| Tabela | Finalidade |
|---|---|
| `Conta` | Armazena os dados de autenticação e o papel de cada utilizador. |
| `Perfil` | Guarda as informações pessoais e preferências associadas à conta. |
| `ProdutoQuimico` | Contém os dados de identificação e as propriedades dos produtos químicos. |
| `Lista` | Representa as listas pessoais criadas pelos utilizadores. |
| `ListaProduto` | Associa produtos químicos às respetivas listas. |
| `Perigo` | Armazena os perigos e as respetivas classificações GHS. |
| `ProdutoPerigo` | Relaciona produtos químicos com os perigos que lhes estão associados. |
| `FichaSeguranca` | Regista os metadados das Fichas de Dados de Segurança (FDS). |
| `LocalArmazenamento` | Representa os locais físicos destinados ao armazenamento de produtos. |
| `Armazenamento` | Regista as quantidades de produtos existentes em cada local. |
| `Incompatibilidade` | Guarda as incompatibilidades identificadas entre pares de produtos químicos. |

Existem ainda sete tabelas auxiliares, destinadas a suportar funcionalidades específicas e a integração de informação externa:

| Tabela | Finalidade |
|---|---|
| `CandidatoPubChem` | Armazena compostos obtidos através do PubChem que aguardam validação administrativa. |
| `ProdutoNIST` | Guarda a identificação e os dados gerais associados a produtos consultados no NIST. |
| `PropriedadeNIST` | Armazena propriedades físico-químicas provenientes do NIST. |
| `ProdutoSVHC` | Regista informação sobre substâncias identificadas como SVHC. |
| `ProdutoAutorizacao` | Guarda informação relativa a substâncias sujeitas a autorização. |
| `ProdutoRestricao` | Regista substâncias abrangidas por restrições. |
| `ReferenciaArmazenamento` | Armazena referências e recomendações relacionadas com o armazenamento seguro. |

Esta organização permite separar a informação principal dos dados complementares, facilitando a manutenção e a expansão da aplicação.

## 4. Relações e integridade dos dados

As tabelas encontram-se relacionadas através de chaves primárias e estrangeiras. As chaves primárias identificam individualmente cada registo, enquanto as chaves estrangeiras estabelecem ligações entre tabelas e ajudam a impedir referências a registos inexistentes.

Foram também definidas restrições de integridade, nomeadamente:

- **NOT NULL:** impede que determinados campos obrigatórios fiquem sem valor.
- **UNIQUE:** evita a duplicação de valores ou combinações de valores que devem ser únicos.
- **CHECK:** permite estabelecer condições que os dados têm de respeitar.
- **DEFAULT:** define valores atribuídos automaticamente quando não é indicado outro valor.

Entre os exemplos implementados encontram-se a unicidade do endereço de email das contas, a validação de quantidades não negativas no inventário e a verificação de que a temperatura mínima de um local não ultrapassa a temperatura máxima, quando ambas estão preenchidas.

Também existem restrições que impedem a associação de um produto a si próprio como incompatibilidade e que garantem uma ordem consistente na identificação dos dois produtos envolvidos.

## 5. Triggers e regras adicionais

Para além das restrições definidas diretamente nas tabelas, foram utilizados *triggers* para aplicar regras que exigem validações adicionais.

Na hierarquia dos locais de armazenamento, os triggers impedem que um local seja definido como seu próprio elemento superior e evitam a criação de ciclos na estrutura hierárquica.

No caso das incompatibilidades, permitem impedir associações de um produto consigo próprio e normalizar a ordem dos identificadores dos produtos, independentemente da ordem em que são introduzidos.

Estas regras contribuem para a consistência da informação e complementam as validações realizadas pelo backend.

## 6. Integração de dados externos

O ChemSafe utiliza informação proveniente de fontes externas para complementar os dados do catálogo de produtos químicos.

Entre as fontes consideradas encontram-se:

- **PubChem:** utilizado para pesquisar compostos e obter dados de identificação e propriedades físico-químicas. Os novos registos são inicialmente armazenados como candidatos e dependem de aprovação administrativa antes de serem adicionados ao catálogo principal.
- **NIST:** utilizado para complementar a informação dos produtos com identificadores e propriedades físico-químicas.
- **ECHA:** utilizado para registar informação regulamentar relativa a substâncias SVHC, autorizações e restrições.
- **Referências de armazenamento:** permitem guardar fontes documentais e recomendações associadas às condições de armazenamento.

A separação destes dados em tabelas próprias permite conservar a sua origem e informação complementar, sem sobrecarregar a tabela principal dos produtos químicos.

A informação externa é utilizada para enriquecer o catálogo do ChemSafe, sendo posteriormente consultada através da própria aplicação.

## 7. Segurança e manutenção

A segurança da base de dados é complementada pelos mecanismos de autenticação e autorização implementados no backend. As operações são condicionadas pelo papel associado à conta, distinguindo utilizadores comuns de administradores.

As credenciais e configurações privadas são mantidas em ficheiros de ambiente, não devendo ser incluídas no repositório público do projeto.

Para efeitos de manutenção e recuperação de informação, são também considerados backups da base de dados. Estes devem ser guardados em local seguro e atualizados sempre que ocorram alterações importantes, evitando a perda de informação em caso de falha.

A estrutura da base de dados é mantida através de scripts SQL organizados no projeto, permitindo consultar e reproduzir as definições das tabelas e das regras implementadas.

## 8. Considerações finais

A base de dados do ChemSafe foi estruturada para suportar as funcionalidades atuais da aplicação e permitir a sua evolução. A separação da informação por tabelas, a utilização de relações entre entidades e a aplicação de restrições e triggers contribuem para a consistência e organização dos dados.

A integração de fontes externas permite ainda complementar o catálogo com informação físico-química e regulamentar relevante para a gestão e armazenamento de produtos químicos.

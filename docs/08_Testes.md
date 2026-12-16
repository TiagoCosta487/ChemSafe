
# Testes e Validação do ChemSafe

## 1. Introdução

Este documento descreve os testes realizados durante o desenvolvimento do ChemSafe, com o objetivo de verificar o funcionamento das funcionalidades implementadas, a comunicação entre os diferentes componentes e o cumprimento das regras de autenticação, autorização e integridade dos dados.

A validação incidiu sobre as operações principais da aplicação, nomeadamente a gestão de contas, o catálogo químico, as listas pessoais, a informação de segurança, o armazenamento e as integrações com fontes externas.

É importante distinguir os testes efetivamente confirmados das funcionalidades cuja validação permanece incompleta ou que ainda não foram implementadas. A existência de uma tabela na base de dados ou de uma rota na API, por si só, não demonstra que todo o respetivo fluxo funcional esteja concluído.

## 2. Estratégia de testes

Foram consideradas quatro áreas principais:

- **Testes funcionais:** verificam se as operações disponibilizadas pela aplicação produzem os resultados esperados.
- **Testes de validação:** verificam se os dados introduzidos respeitam as regras definidas, incluindo a rejeição de valores inválidos.
- **Testes de autenticação e autorização:** verificam a identificação das contas e a aplicação das permissões associadas a cada papel.
- **Testes de integração:** verificam a comunicação entre frontend, backend, base de dados e fontes externas de informação.

A abordagem utilizada foi predominantemente manual, recorrendo à interface da aplicação, a pedidos HTTP e a consultas SQL. Os resultados apresentados refletem as verificações realizadas durante o desenvolvimento e não correspondem a uma campanha automatizada de testes de regressão.

## 3. Ambiente e ferramentas de teste

| Tecnologia ou ferramenta | Utilização |
|---|---|
| MySQL Server | Execução e armazenamento dos dados da aplicação. |
| MySQL Workbench | Consulta, inspeção e validação da estrutura e dos registos da base de dados. |
| Node.js | Execução do servidor backend. |
| Express | Disponibilização e teste das rotas da API. |
| React | Execução e verificação da interface. |
| PowerShell | Envio de pedidos HTTP e verificação das respostas do backend. |
| Visual Studio Code | Análise do código, execução e correção de problemas. |
| Navegador web | Testes de utilização e verificação visual da aplicação. |

Os testes foram realizados no ambiente de desenvolvimento, com o frontend, o backend e o servidor MySQL em execução local.

## 4. Testes funcionais e de integração

A tabela seguinte reúne os 20 cenários considerados na validação do ChemSafe.

Para interpretar corretamente os resultados, são utilizados quatro estados:

- **Confirmado:** o comportamento foi verificado durante o desenvolvimento.
- **Parcialmente validado:** foi confirmada uma parte do fluxo, mas faltam verificações para considerar a integração integralmente validada.
- **Por validar:** o cenário está definido, mas a respetiva execução ainda necessita de confirmação.
- **Não implementado:** a funcionalidade descrita ainda não está disponível na aplicação.

| ID | Funcionalidade | Procedimento | Resultado esperado | Estado |
|---|---|---|---|---|
| T01 | Inicialização do backend | Executar o servidor backend. | O servidor fica disponível na porta configurada. | Confirmado |
| T02 | Autenticação | Iniciar sessão com credenciais válidas. | É emitido um token JWT e o utilizador consegue aceder à aplicação. | Confirmado |
| T03 | Perfil | Consultar o perfil da conta autenticada. | São apresentados os dados do perfil associado à conta. | Confirmado |
| T04 | Autorização administrativa | Tentar executar uma operação administrativa com uma conta sem permissões. | O backend recusa a operação não autorizada. | Confirmado |
| T05 | Consulta de locais | Consultar os locais de armazenamento como utilizador comum. | Os locais são apresentados sem disponibilizar operações de gestão administrativa. | Confirmado |
| T06 | Gestão de locais | Criar ou editar locais através de uma conta administradora. | A operação é permitida e os dados são atualizados. | Confirmado |
| T07 | Consulta de armazenamento | Consultar os registos de armazenamento como utilizador comum. | Os registos são apresentados em modo de consulta. | Confirmado |
| T08 | Gestão de armazenamento | Criar ou editar registos através de uma conta administradora. | A operação é permitida e os dados são guardados. | Confirmado |
| T09 | Listas pessoais | Criar e alterar uma lista pessoal. | A lista é guardada e as alterações ficam disponíveis para a respetiva conta. | Confirmado |
| T10 | Incompatibilidades | Tentar registar uma incompatibilidade de um produto consigo próprio. | A operação é rejeitada. | Confirmado |
| T11 | Pesquisa PubChem | Pesquisar uma substância e guardar o candidato encontrado. | O candidato fica registado para análise administrativa. | Confirmado |
| T12 | Aprovação PubChem | Aprovar um candidato através de uma conta administradora. | O candidato é aprovado e associado ao catálogo quando os dados necessários são válidos. | Confirmado |
| T13 | Fichas de Dados de Segurança | Consultar as FDS associadas aos produtos. | São apresentados os metadados e disponibilizados os documentos PDF existentes. | Confirmado |
| T14 | Validação de quantidades | Tentar introduzir uma quantidade negativa num registo de armazenamento. | A operação é rejeitada. | Por validar |
| T15 | Hierarquia de locais | Tentar criar uma relação hierárquica circular entre locais. | A operação é rejeitada. | Por validar |
| T16 | Importação CAMEO | Importar dados de compatibilidade e analisar a correspondência com os produtos do catálogo. | Os registos são classificados e associados aos produtos correspondentes. | Parcialmente validado |
| T17 | Pesquisa NIST | Pesquisar um composto na fonte NIST. | São apresentados os dados de identificação encontrados. | Confirmado |
| T18 | Integração ECHA | Executar as operações de pesquisa e importação das listas regulatórias. | Os registos são analisados e associados aos produtos correspondentes. | Parcialmente validado |
| T19 | Alertas automáticos de incompatibilidade | Colocar no mesmo local produtos que tenham uma incompatibilidade registada. | A aplicação apresenta um alerta informativo sem bloquear o armazenamento. | Não implementado |
| T20 | Idiomas | Alterar o idioma da interface. | Os textos da interface são apresentados no idioma selecionado. | Por validar |

### 4.1. Síntese dos resultados

A distribuição dos 20 cenários, de acordo com o estado registado, é a seguinte:

| Estado | Número de testes |
|---|---:|
| Confirmado | 14 |
| Parcialmente validado | 2 |
| Por validar | 3 |
| Não implementado | 1 |
| **Total** | **20** |

Os 14 testes confirmados correspondem a funcionalidades verificadas durante o desenvolvimento. Os dois testes parcialmente validados dizem respeito às integrações CAMEO e ECHA, cuja existência e processamento de dados foram verificados, mas cuja validação integral permanece por concluir.

Os três testes por validar correspondem a cenários específicos de validação de dados e à verificação integral da interface multilingue. O teste T19 identifica uma funcionalidade prevista, mas ainda não implementada; por isso, não deve ser contabilizada como um teste executado com sucesso nem como uma falha de execução.

## 5. Testes de autenticação e autorização

O ChemSafe distingue dois papéis de conta: utilizador comum e administrador.

A autenticação é realizada através de credenciais e de um token JWT. Após a autenticação, o backend utiliza a informação associada ao token para identificar a conta e verificar as permissões necessárias à execução de operações protegidas.

A interface adapta os elementos apresentados ao papel do utilizador. No entanto, a ocultação de opções no frontend não constitui, por si só, um mecanismo de segurança: a autorização efetiva deve ser verificada no backend.

Durante o desenvolvimento foram verificadas situações como:

- Acesso de um utilizador comum às funcionalidades de consulta;
- Consulta de locais e registos de armazenamento sem permissões de gestão;
- Recusa de operações administrativas por contas sem o papel adequado;
- Criação e edição de locais por administradores;
- Criação e edição de registos de armazenamento por administradores.

Estas verificações permitem confirmar a separação funcional entre os dois papéis nas operações testadas. Não representam, contudo, uma auditoria completa de segurança ou uma análise de todas as rotas da API.

## 6. Validação das fontes externas

O ChemSafe integra ou prevê a utilização de diferentes fontes externas para enriquecer a informação do catálogo químico. A validação destas integrações exige cuidados adicionais, uma vez que os dados recebidos podem apresentar diferenças de nomenclatura, âmbito de aplicação e estrutura.

### 6.1. PubChem

A integração PubChem permite pesquisar substâncias e guardar candidatos para análise administrativa. O processo de aprovação procura evitar a introdução automática de registos sem revisão.

Durante o desenvolvimento foram confirmadas operações de pesquisa, armazenamento de candidatos e aprovação administrativa. A informação aprovada pode ser integrada no catálogo, mantendo-se a distinção entre os dados recebidos da fonte externa e os dados do produto registado.

### 6.2. CAMEO Chemicals

A integração CAMEO utiliza um ficheiro CSV de compatibilidade para analisar relações entre substâncias.

Foi executada uma importação de demonstração que analisou 10 relações, classificadas entre incompatíveis, de precaução e compatíveis. O processamento permitiu inserir e atualizar registos, mas a correspondência entre todas as designações da fonte e os produtos do catálogo necessita de validação adicional.

A classificação proveniente da fonte e o estado de validação administrativa são conceitos distintos. Um registo importado não deve ser automaticamente interpretado como uma incompatibilidade validada.

### 6.3. NIST

A pesquisa NIST foi verificada através da consulta de informação de identificação de compostos, incluindo identificador, CAS, fórmula química e massa molar.

Foi também testada a associação de informação NIST a um produto do catálogo. No entanto, a pesquisa e a associação de dados não significam que todas as propriedades adicionais disponibilizadas pela fonte estejam importadas ou apresentadas na aplicação.

### 6.4. ECHA

Foram executadas operações de análise e importação de dados relativos às listas SVHC, de autorização e de restrições.

Os resultados obtidos demonstraram a capacidade de processar os conjuntos de dados e identificar correspondências com produtos do catálogo. Contudo, nem todos os registos externos encontram correspondência direta com os produtos existentes, pelo que a integração não deve ser descrita como uma sincronização integral da base de dados ECHA.

## 7. Limitações identificadas

Apesar dos resultados obtidos, existem limitações que devem ser consideradas na avaliação do projeto:

- A validação foi predominantemente manual e não foi implementada uma suite automatizada de testes de regressão.
- Nem todos os cenários de introdução de dados inválidos foram executados.
- A prevenção de ciclos na hierarquia dos locais necessita de validação específica.
- A integração CAMEO exige atenção à correspondência entre nomes externos e designações internas.
- A integração ECHA não garante correspondência de todos os registos externos com o catálogo.
- A pesquisa NIST foi verificada, mas isso não significa que todas as propriedades adicionais da fonte estejam integradas na interface.
- A deteção automática de incompatibilidades entre produtos colocados no mesmo local ainda não está implementada.
- A instalação e execução num computador sem o ambiente de desenvolvimento utilizado no projeto necessitam de um teste independente.
- A recuperação da base de dados através de uma cópia de segurança não foi considerada um cenário de teste concluído.

Além disso, a validação de informação química exige uma análise documental própria. A presença de uma classificação, FDS ou relação de incompatibilidade na base de dados não garante que a informação seja aplicável a todas as concentrações, purezas, formas de apresentação ou condições de utilização.

## 8. Considerações finais

Os testes realizados permitiram confirmar o funcionamento de várias funcionalidades essenciais do ChemSafe, em particular a autenticação, a separação de permissões, a consulta e gestão de locais e armazenamento, as listas pessoais e o processo de análise de candidatos PubChem.

As integrações CAMEO e ECHA demonstraram capacidade de processamento de dados, mas permanecem parcialmente validadas. Outras situações, como a validação de determinadas regras de negócio e a interface multilingue, necessitam de testes adicionais.

A deteção automática de incompatibilidades no mesmo local permanece como uma funcionalidade não implementada. Esta limitação deve ser considerada na avaliação do âmbito efetivamente concluído.

Deste modo, os resultados apresentados refletem o estado de desenvolvimento e validação do projeto, distinguindo as funcionalidades confirmadas das que necessitam de trabalho adicional.

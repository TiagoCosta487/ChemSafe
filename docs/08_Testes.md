# Testes e Validação do ChemSafe

## 1. Introdução

Os testes do ChemSafe têm como objetivo verificar o funcionamento das funcionalidades implementadas, a comunicação entre os diferentes componentes e o cumprimento das regras de acesso.

A validação é especialmente importante nas operações de administração, uma vez que a aplicação distingue utilizadores comuns de administradores.

Os testes descritos neste documento correspondem a verificações realizadas durante o desenvolvimento e a verificações que ainda devem ser executadas antes da entrega final.

## 2. Estratégia de testes

Foram consideradas quatro áreas principais:

- **Testes funcionais:** verificam se as funcionalidades executam as operações previstas.
- **Testes de validação:** verificam se os dados introduzidos respeitam as regras definidas.
- **Testes de autenticação e autorização:** verificam o acesso e as permissões de cada papel.
- **Testes de integração:** verificam a comunicação entre frontend, backend, base de dados e fontes externas.

## 3. Ambiente de testes

| Tecnologia ou ferramenta | Utilização |
|---|---|
| MySQL Server | Execução da base de dados. |
| MySQL Workbench | Consulta e verificação dos dados. |
| Node.js | Execução do backend. |
| Express | Gestão das rotas da API. |
| React | Interface da aplicação. |
| PowerShell | Pedidos HTTP e testes do backend. |
| Visual Studio Code | Análise e desenvolvimento do código. |
| Navegador web | Testes de utilização da interface. |

## 4. Testes funcionais e de integração

| ID | Funcionalidade | Procedimento | Resultado esperado | Estado |
|---|---|---|---|---|
| T01 | Inicialização do backend | Executar o servidor. | O backend fica disponível na porta configurada. | Confirmado durante o desenvolvimento |
| T02 | Autenticação | Iniciar sessão com credenciais válidas. | É emitido um token e o utilizador acede à aplicação. | Confirmado durante o desenvolvimento |
| T03 | Perfil | Consultar o perfil autenticado. | São apresentados os dados da conta. | Confirmado durante o desenvolvimento |
| T04 | Autorização administrativa | Executar uma operação administrativa com uma conta sem permissões. | A operação é recusada. | Confirmado durante o desenvolvimento |
| T05 | Gestão de locais | Consultar locais como utilizador comum. | Os locais são apresentados sem permitir a sua gestão. | Confirmado durante o desenvolvimento |
| T06 | Gestão de locais | Criar ou editar locais como administrador. | A operação é permitida. | Confirmado durante o desenvolvimento |
| T07 | Armazenamento | Consultar os registos como utilizador comum. | Os registos são apresentados em modo de consulta. | Confirmado durante o desenvolvimento |
| T08 | Armazenamento | Criar ou editar registos como administrador. | A operação é permitida. | Confirmado durante o desenvolvimento |
| T09 | Listas pessoais | Criar e alterar uma lista. | A lista é guardada e atualizada. | Confirmado durante o desenvolvimento |
| T10 | Incompatibilidades | Tentar criar uma incompatibilidade de um produto consigo próprio. | A operação é rejeitada. | Confirmado durante o desenvolvimento |
| T11 | PubChem | Pesquisar e guardar um candidato. | O candidato fica disponível para análise. | Confirmado durante o desenvolvimento |
| T12 | Aprovação PubChem | Aprovar um candidato como administrador. | O produto é integrado no catálogo, quando os dados são válidos. | Confirmado durante o desenvolvimento |
| T13 | FDS | Consultar os documentos associados a produtos. | São apresentados os metadados e documentos disponíveis. | Confirmado durante o desenvolvimento |
| T14 | Quantidades | Introduzir uma quantidade negativa. | A operação é rejeitada. | Por validar nesta revisão |
| T15 | Hierarquia de locais | Criar uma relação hierárquica circular. | A operação é rejeitada. | Por validar nesta revisão |
| T16 | CAMEO | Importar informação de compatibilidade. | Os registos são processados e associados aos produtos correspondentes. | Por validar integralmente |
| T17 | NIST | Pesquisar um composto. | São apresentados os dados encontrados na fonte. | Confirmado durante o desenvolvimento |
| T18 | ECHA | Executar uma pesquisa. | São apresentados os resultados disponibilizados pelo serviço. | Por validar integralmente |
| T19 | Alertas | Colocar no mesmo local produtos com incompatibilidades registadas. | O sistema apresenta o alerta correspondente. | Por validar nesta revisão |
| T20 | Idiomas | Alterar o idioma da interface. | Os textos da interface são apresentados no idioma selecionado. | Por validar integralmente |

O estado dos testes deve ser atualizado apenas depois da respetiva execução.

## 5. Testes de autorização

As operações administrativas são protegidas no backend através de middleware de autorização.

A interface também adapta os elementos apresentados ao papel da conta, mas esta separação visual não substitui a validação do servidor.

Foram consideradas as seguintes situações:

- Utilizador comum a consultar locais;
- Utilizador comum a consultar armazenamento;
- Utilizador comum a tentar executar operações administrativas;
- Administrador a criar e editar locais;
- Administrador a criar e editar registos de armazenamento;
- Administrador a gerir informação de segurança.

O objetivo é garantir que uma operação não autorizada é recusada mesmo quando o pedido é enviado diretamente para a API.

## 6. Resultados e observações

Durante o desenvolvimento foram identificados e corrigidos problemas relacionados com a autenticação, utilização do token JWT, permissões administrativas e comunicação entre frontend e backend.

Foram também realizadas verificações às operações de consulta e gestão de locais e armazenamento, distinguindo o acesso de utilizadores comuns do acesso administrativo.

A integração PubChem foi desenvolvida com um processo de análise e aprovação de candidatos.

A implementação das restantes fontes externas e a validação de todos os cenários de incompatibilidade devem ser consideradas separadamente, uma vez que a existência de uma rota ou tabela não comprova, por si só, o funcionamento completo da integração.

## 7. Limitações dos testes

Os testes realizados durante o desenvolvimento não constituem uma certificação de ausência de erros.

Continuam a ser importantes:
- Testes completos da interface;
- Testes com diferentes contas e papéis;
- Testes de dados inválidos;
- Testes de integridade da base de dados;
- Testes de importação e correspondência de nomes;
- Testes de alertas de incompatibilidade;
- Testes de instalação num computador sem ambiente de desenvolvimento;
- Testes de recuperação através de backup.

A estrutura real da base de dados deve também ser comparada com os scripts SQL, em particular nas tabelas FichaSeguranca e Incompatibilidade.

## 8. Considerações finais

Os testes permitiram validar várias funcionalidades fundamentais do ChemSafe e corrigir problemas identificados durante a implementação.

A validação deve continuar a acompanhar a evolução da aplicação, mantendo uma distinção clara entre testes executados, testes pendentes e funcionalidades ainda não verificadas.
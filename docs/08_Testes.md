
# 8. Testes do Sistema

## 8.1. Introdução

Os testes realizados no ChemSafe tiveram como objetivo verificar o funcionamento dos principais módulos da aplicação, a consistência dos dados e o cumprimento das regras de segurança e permissões.

A verificação incidiu sobretudo sobre:
- Inicialização e disponibilidade do backend.
- Autenticação e gestão de sessões.
- Controlo de acessos e permissões administrativas.
- Gestão de listas pessoais.
- Consulta e gestão do armazenamento.
- Integridade dos dados.
- Consulta e gestão de informação de segurança.
- Integração com fontes externas.
- Disponibilidade dos diferentes idiomas.

Os testes permitiram identificar funcionalidades operacionais e distinguir as funcionalidades previstas que ainda não se encontram implementadas.

## 8.2. Ambiente de testes

Os testes foram realizados num ambiente local de desenvolvimento, utilizando as tecnologias e ferramentas do projeto.

| Componente | Tecnologia |
|---|---|
| Sistema operativo | Windows |
| Ambiente de execução | Node.js |
| Gestor de pacotes | npm |
| Frontend | React e Vite |
| Backend | Node.js e Express |
| Base de dados | MySQL 8 |
| Ferramenta de administração da BD | MySQL Workbench |
| Ambiente de desenvolvimento | Visual Studio Code |
| Terminal | PowerShell |
| Navegador | Navegador web compatível |

## 8.3. Estratégia de testes

A estratégia de testes incidiu sobre quatro áreas principais.

### 8.3.1. Testes funcionais

Verificam se as funcionalidades implementadas correspondem aos resultados esperados.

Exemplos:
- Registar uma conta.
- Iniciar sessão.
- Consultar produtos químicos.
- Criar e alterar listas pessoais.
- Consultar locais de armazenamento.

### 8.3.2. Testes de segurança

Verificam se o sistema impede operações realizadas por utilizadores sem permissões suficientes.

Exemplos:
- Tentar executar operações administrativas com uma conta comum.
- Consultar informação protegida sem autenticação.
- Verificar a proteção das palavras-passe.

### 8.3.3. Testes de integridade

Verificam se as regras de negócio e as restrições da base de dados impedem a introdução de dados inválidos.

Exemplos:
- Tentar introduzir quantidades negativas.
- Criar incompatibilidades de um produto consigo próprio.
- Criar hierarquias circulares de locais.

### 8.3.4. Testes de integração

Verificam a comunicação entre os diferentes componentes, nomeadamente frontend, backend, base de dados e fontes externas.

## 8.4. Testes realizados

A tabela seguinte apresenta os 20 testes identificados no Anexo C do relatório.

| ID | Funcionalidade | Procedimento | Resultado esperado | Estado |
|---|---|---|---|---|
| T01 | Inicialização do backend | Executar o servidor. | O backend fica disponível na porta configurada. | Confirmado |
| T02 | Autenticação | Iniciar sessão com credenciais válidas. | É emitido um token e o utilizador acede à aplicação. | Confirmado |
| T03 | Perfil | Consultar o perfil autenticado. | São apresentados os dados da conta. | Confirmado |
| T04 | Autorização administrativa | Executar uma operação administrativa com uma conta sem permissões. | A operação é recusada. | Confirmado |
| T05 | Gestão de locais | Consultar locais como utilizador comum. | Os locais são apresentados sem permitir a sua gestão. | Confirmado |
| T06 | Gestão de locais | Criar ou editar locais como administrador. | A operação é permitida. | Confirmado |
| T07 | Armazenamento | Consultar registos como utilizador comum. | Os registos são apresentados em modo de consulta. | Confirmado |
| T08 | Armazenamento | Criar ou editar registos como administrador. | A operação é permitida. | Confirmado |
| T09 | Listas pessoais | Criar e alterar uma lista. | A lista é guardada e atualizada. | Confirmado |
| T10 | Incompatibilidades | Tentar criar uma incompatibilidade de um produto consigo próprio. | A operação é rejeitada. | Confirmado |
| T11 | PubChem | Pesquisar e guardar um candidato. | O candidato fica disponível para análise. | Confirmado |
| T12 | Aprovação PubChem | Aprovar um candidato como administrador. | O produto é integrado no catálogo, quando os dados são válidos. | Confirmado |
| T13 | Fichas de segurança | Consultar documentos associados a produtos. | São apresentados os metadados e documentos disponíveis. | Confirmado |
| T14 | Quantidades | Introduzir uma quantidade negativa. | A operação é rejeitada. | Confirmado |
| T15 | Hierarquia de locais | Criar uma relação hierárquica circular. | A operação é rejeitada. | Confirmado |
| T16 | CAMEO | Importar informação de compatibilidade. | Os registos são processados e associados aos produtos. | Não implementado |
| T17 | NIST | Pesquisar um composto. | São apresentados os dados encontrados na fonte. | Não implementado |
| T18 | ECHA | Pesquisar uma substância através da API. | É devolvida a ligação para a pesquisa no portal oficial. | Não implementado |
| T19 | Alertas | Colocar no mesmo local produtos com incompatibilidades registadas. | O sistema apresenta o alerta correspondente. | Não implementado |
| T20 | Idiomas | Alterar o idioma da interface. | Os textos são apresentados no idioma selecionado. | Confirmado |

## 8.5. Análise dos resultados

Os testes confirmados demonstram o funcionamento dos principais módulos implementados.

### 8.5.1. Autenticação e segurança

Os testes T01 a T04 permitiram verificar a inicialização do backend, a autenticação e o controlo das permissões.

Foi confirmada a emissão de tokens JWT após uma autenticação válida e a recusa de operações administrativas realizadas por contas sem permissões.

As palavras-passe são armazenadas através de hashing, não sendo guardadas diretamente na base de dados.

### 8.5.2. Gestão de locais e armazenamento

Os testes T05 a T08 permitiram verificar a distinção entre as permissões dos utilizadores comuns e dos administradores.

Os utilizadores comuns podem consultar os locais e os registos de armazenamento, enquanto os administradores podem efetuar operações de gestão.

### 8.5.3. Listas pessoais

O teste T09 confirmou a criação e atualização de listas pessoais.

O sistema associa cada lista à respetiva conta, impedindo que outros utilizadores alterem listas que não lhes pertencem.

### 8.5.4. Integridade e validação

Os testes T10, T14 e T15 permitiram verificar algumas das regras de integridade do sistema.

Foram confirmadas as seguintes restrições:

- Não é possível criar uma incompatibilidade de um produto consigo próprio.
- Não são aceites quantidades negativas.
- Não são permitidas hierarquias circulares entre locais de armazenamento.

### 8.5.5. Integração e informação de segurança

Os testes T11, T12 e T13 verificaram a pesquisa e aprovação de candidatos do PubChem e a consulta de FDS.

A aprovação administrativa permite integrar substâncias no catálogo, evitando duplicações.

A consulta de FDS permite apresentar os respetivos metadados e abrir os documentos PDF disponíveis.

### 8.5.6. Funcionalidades não implementadas

Os testes T16 a T19 correspondem a funcionalidades previstas, mas não implementadas na versão atual.

| ID | Funcionalidade | Situação |
|---|---|---|
| T16 | Importação automática de incompatibilidades CAMEO | A informação pode ser consultada, mas não é importada automaticamente para a base de dados. |
| T17 | Pesquisa e integração de dados NIST | As estruturas da base de dados estão preparadas, mas a integração descrita no teste não está implementada. |
| T18 | Pesquisa de substâncias através da API ECHA | A aplicação permite preparar ligações para pesquisa no portal oficial, não executando a integração prevista no teste. |
| T19 | Alertas automáticos de incompatibilidade | Não existe ainda um mecanismo de alerta automático quando produtos incompatíveis estão registados no mesmo local. |

O teste T20 confirma a possibilidade de alterar o idioma da interface entre português, inglês e espanhol.

## 8.6. Síntese dos resultados

O relatório apresenta a seguinte síntese global:

| Estado | Número de testes |
|---|---:|
| Confirmados | 18 |
| Não implementados | 2 |
| Total | 20 |

**Nota de consistência documental:** existe uma divergência entre esta síntese global e a tabela individual do Anexo C. Na tabela individual, T16, T17, T18 e T19 aparecem como não implementados, enquanto a síntese contabiliza apenas dois testes não implementados. Esta documentação mantém os estados individuais do Anexo C e reproduz separadamente a contagem global indicada no relatório. A divergência deve ser confirmada antes de se considerar a contagem final definitiva.

## 8.7. Limitações dos testes

Apesar dos resultados obtidos, existem limitações que devem ser consideradas.

- Nem todas as integrações externas foram implementadas.
- Os alertas automáticos de incompatibilidade ainda não estão disponíveis.
- A gestão de FDS, incompatibilidades e candidatos PubChem não possui ecrãs administrativos próprios.
- A cobertura de testes automatizados unitários e de integração ainda pode ser reforçada.
- A abrangência do catálogo químico depende da quantidade e qualidade dos dados disponíveis.

## 8.8. Melhorias futuras

Como evolução da estratégia de testes, propõe-se:

1. Desenvolver testes automatizados para as operações principais da API.
2. Criar testes de integração entre frontend, backend e MySQL.
3. Reforçar os testes de autorização e isolamento de dados entre contas.
4. Testar sistematicamente as importações do PubChem.
5. Acrescentar testes para a validação das FDS e incompatibilidades.
6. Implementar testes para os alertas automáticos quando essa funcionalidade estiver disponível.
7. Verificar a consistência dos dados provenientes das fontes externas.

## 8.9. Considerações finais

Os testes realizados permitiram verificar o funcionamento dos principais módulos do ChemSafe, nomeadamente autenticação, gestão de contas, catálogo, listas pessoais, armazenamento e consulta de informação de segurança.

Os resultados demonstram que a aplicação possui uma estrutura funcional, embora algumas funcionalidades previstas ainda necessitem de desenvolvimento.

A realização de testes adicionais, sobretudo automatizados, permitirá aumentar a fiabilidade e a robustez da aplicação.

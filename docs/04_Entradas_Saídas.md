
# 4. Entradas e Saídas do Sistema

## 4.1. Introdução

O ChemSafe recebe informação proveniente dos utilizadores, dos administradores e de fontes externas, processando-a de acordo com as funcionalidades disponíveis.

As entradas correspondem aos dados introduzidos ou fornecidos ao sistema. As saídas representam os resultados apresentados após o processamento desses dados ou a realização de operações de consulta.

A análise destas interações permite compreender a comunicação entre os diferentes intervenientes e o sistema, identificando os principais fluxos de informação.

## 4.2. Entradas do sistema e respetiva origem

As entradas encontram-se organizadas de acordo com a sua origem e finalidade.

| Entrada | Origem | Utilização |
|---|---|---|
| Email e palavra-passe | Utilizador | Registo de conta e autenticação. |
| Nome e idioma | Utilizador | Atualização do perfil e preferências. |
| Termos de pesquisa | Utilizador | Pesquisa de produtos no catálogo. |
| Dados das listas (nome, descrição e cor) | Utilizador | Criação e gestão de listas pessoais. |
| Produtos selecionados | Utilizador | Adição ou remoção de produtos das listas. |
| Candidatos PubChem | Administrador / PubChem | Análise e aprovação de substâncias antes da integração no catálogo. |
| Fichas de Dados de Segurança | Administrador | Registo, atualização e validação de FDS. |
| Dados de incompatibilidade | Administrador | Registo e validação de incompatibilidades. |
| Dados dos locais | Administrador | Criação, edição e importação de locais de armazenamento. |
| Produto, quantidade e unidade | Administrador | Criação e atualização do inventário. |
| Dados de fontes externas | PubChem, NIST, ECHA e CAMEO | Complemento da informação química e regulamentar. |

Os dados existentes na base de dados e apenas consultados não são considerados novas entradas.

## 4.3. Saídas do sistema e respetivo destino

As saídas correspondem à informação devolvida pela aplicação após o processamento dos pedidos.

| Saída | Destino | Descrição |
|---|---|---|
| Resultado da autenticação | Utilizador | Confirmação do acesso e emissão do token de sessão. |
| Dados do perfil | Utilizador | Informação da conta autenticada e respetivas preferências. |
| Catálogo e detalhe do produto | Utilizador | Identificação, fórmula e propriedades físico-químicas das substâncias. |
| Informação de perigos | Utilizador | Classificações GHS/CLP e respetivas fontes. |
| Fichas de segurança | Utilizador | Metadados das FDS e acesso ao PDF, quando disponível. |
| Incompatibilidades | Utilizador | Pares de produtos, motivo, fonte e classificação. |
| Listas pessoais | Utilizador | Listas criadas e produtos associados. |
| Locais e inventário | Utilizador | Hierarquia dos locais, produtos e quantidades registadas. |
| Alertas de incompatibilidade | Utilizador | Funcionalidade prevista, ainda não implementada. |
| Resultado de importação | Administrador | Resumo da importação de compostos do PubChem ou locais através de CSV. |
| Mensagens de validação | Utilizador ou administrador | Confirmação das operações ou explicação de erros. |

## 4.4. Processamento das entradas

O processamento da informação é realizado principalmente pelo backend, que funciona como intermediário entre a interface, a base de dados e os serviços externos.

O fluxo geral de funcionamento é o seguinte:

1. O utilizador ou administrador introduz dados ou solicita uma operação na interface.
2. O frontend envia um pedido HTTP à API do backend.
3. O backend verifica a autenticação e as permissões necessárias.
4. Os dados recebidos são validados de acordo com as regras de negócio.
5. Quando necessário, o backend consulta ou atualiza a base de dados MySQL.
6. Se a operação envolver uma fonte externa, o backend efetua a respetiva consulta.
7. O resultado é devolvido ao frontend.
8. A interface apresenta a informação ou uma mensagem relativa à operação.

O frontend não estabelece ligações diretas à base de dados nem executa diretamente as operações administrativas.

## 4.5. Interação com fontes externas

O ChemSafe utiliza diferentes fontes externas para complementar a informação relativa às substâncias químicas.

| Fonte | Tipo de informação | Utilização na versão atual |
|---|---|---|
| PubChem | Identificação e propriedades químicas | Pesquisa, análise e importação de candidatos após aprovação administrativa. |
| NIST Chemistry WebBook | Informação e propriedades químicas | Consulta através das operações disponíveis. |
| ECHA | Informação regulamentar, incluindo SVHC, autorizações e restrições | Preparação de ligações para pesquisa no portal oficial. |
| CAMEO Chemicals | Informação sobre reatividade e incompatibilidade | Consulta do ficheiro de compatibilidade. |
| Labbox / Labkem | Fichas de Dados de Segurança | Obtenção de documentação de segurança dos compostos. |

Apenas a integração com o PubChem permite importar substâncias para o catálogo através do processo de aprovação administrativa.

As restantes fontes são utilizadas para consulta ou apoio documental, não existindo importação automática dos respetivos dados para o catálogo na versão atual.

Sempre que são apresentados dados externos, a identificação da respetiva origem é importante para permitir a sua rastreabilidade e interpretação correta.

## 4.6. Pré-condições e pós-condições

Uma pré-condição corresponde a uma condição que deve ser satisfeita antes de uma operação ser executada. Uma pós-condição descreve o resultado esperado após a conclusão bem-sucedida da operação.

| Funcionalidade | Ator | Pré-condições | Pós-condições |
|---|---|---|---|
| Autenticação | Utilizador | Conta registada e credenciais corretas. | É emitido um token JWT e o acesso respeita o papel da conta. |
| Perfil | Utilizador | Sessão iniciada. | Os dados do perfil são apresentados ou atualizados. |
| Listas pessoais | Utilizador | Sessão iniciada, lista pertencente à conta e produtos existentes. | Lista e associações atualizadas, sem acesso por outros utilizadores. |
| Catálogo e produtos | Utilizador | Sessão iniciada e produto existente. | Informação disponível sobre a substância apresentada. |
| Fichas de segurança | Administrador (escrita) / Utilizador (consulta) | Sessão iniciada e produto existente; permissões administrativas para alterações. | Ficha associada ao produto, com estado de validação registado. |
| Incompatibilidades | Administrador (escrita) / Utilizador (consulta) | Dois produtos existentes, fonte e classificação indicadas; permissões administrativas para alterações. | Incompatibilidade associada ao par, com estado de validação. |
| Locais e armazenamento | Administrador | Sessão iniciada, produto e local existentes e dados de quantidade e unidade válidos. | Registo criado, atualizado ou eliminado. |
| Fontes externas | Utilizador (consulta) / Administrador (importação) | Sessão iniciada e fonte disponível; permissões administrativas para importar. | Informação apresentada ou processada com a fonte identificada. |

## 4.7. Considerações sobre a segurança e integridade dos dados

O processamento das entradas deve respeitar as regras de segurança e integridade do ChemSafe.

Entre as principais condições encontram-se:

- Apenas utilizadores autenticados podem aceder às rotas protegidas.
- As operações administrativas são verificadas no backend.
- Cada utilizador só pode gerir as suas próprias listas.
- As quantidades de armazenamento não podem ser negativas.
- As incompatibilidades devem envolver dois produtos diferentes.
- Os dados provenientes de fontes externas devem conservar a identificação da sua origem.
- A ausência de uma incompatibilidade registada não deve ser interpretada como confirmação de compatibilidade.

## 4.8. Considerações finais

A análise das entradas e saídas demonstra que o ChemSafe funciona como um sistema centralizado de consulta e gestão de informação química.

A separação entre frontend, backend, base de dados e fontes externas permite controlar o processamento da informação, aplicar regras de segurança e garantir a organização dos dados.

Esta estrutura constitui a base para a comunicação entre os diferentes módulos da aplicação e os seus utilizadores.

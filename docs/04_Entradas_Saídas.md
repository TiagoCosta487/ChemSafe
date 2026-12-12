# Entradas e saídas do sistema

## 1. Introdução

O ChemSafe recebe informação introduzida pelos utilizadores, dados provenientes da base de dados e informação consultada em fontes externas.

As entradas podem originar registos novos, atualizações ou operações de consulta. As saídas são apresentadas na interface ou disponibilizadas através de documentos e respostas do backend.

## 2. Entradas do sistema e respetiva origem

| Entrada | Origem | Utilização |
|---|---|---|
| Email e palavra-passe | Utilizador | Registo e autenticação |
| Nome e preferências do perfil | Utilizador | Atualização do perfil |
| Dados de pesquisa | Utilizador | Pesquisa no catálogo e nas fontes externas |
| Dados de listas | Utilizador | Criar e gerir listas pessoais |
| Identificação de produtos | Base de dados e PubChem | Consulta e enriquecimento do catálogo |
| Dados físico-químicos | Base de dados e fontes externas | Caracterização dos produtos |
| Classificações de perigo | Base de dados e fontes documentais | Consulta dos perigos |
| Fichas de Dados de Segurança | Administrador e documentos de origem | Consulta e validação de FDS |
| Dados de incompatibilidade | Administrador e fontes documentais | Consulta e registo de incompatibilidades |
| Dados de locais | Administrador | Gestão dos locais de armazenamento |
| Quantidades e unidades | Administrador | Gestão do inventário |
| Referências de armazenamento | Administrador e fontes documentais | Documentação associada aos locais |
| Candidatos PubChem | Serviço PubChem | Análise e aprovação de novos produtos |
| Dados NIST | Serviço NIST | Pesquisa e consulta de informação |
| Dados ECHA | Serviço ECHA | Pesquisa e consulta regulamentar |
| Dados CAMEO | Ficheiro de compatibilidade e fonte CAMEO | Importação de informação de reatividade |

## 3. Saídas do sistema e respetivos destinos

| Saída | Destino | Descrição |
|---|---|---|
| Resultado da autenticação | Utilizador | Confirmação de acesso e token de sessão |
| Dados do perfil | Utilizador | Informação da conta autenticada |
| Catálogo de produtos | Utilizador | Lista de substâncias disponíveis |
| Detalhe do produto | Utilizador | Identificação e propriedades físico-químicas |
| Informação de perigos | Utilizador | Perigos associados ao produto |
| Fichas de segurança | Utilizador | Dados e documentos PDF disponíveis |
| Incompatibilidades | Utilizador | Relações e classificações registadas |
| Listas pessoais | Utilizador | Listas e produtos associados |
| Locais de armazenamento | Utilizador | Estrutura e descrição dos locais |
| Inventário | Utilizador | Produtos, quantidades e localizações |
| Alertas | Utilizador | Situações identificadas a partir de incompatibilidades registadas |
| Candidatos PubChem | Administrador | Registos pendentes de análise |
| Resultado de importação | Administrador | Resumo da operação e registos processados |
| Mensagens de validação | Utilizador ou administrador | Confirmação ou explicação de erros |

## 4. Pré-condições e pós-condições

### 4.1. Conta e autenticação

**Pré-condições**
- O utilizador tem acesso à aplicação.
- Para iniciar sessão, a conta deve estar previamente registada.

**Pós-condições**
- As credenciais são verificadas.
- Em caso de sucesso, é emitido um token JWT.
- O utilizador passa a poder aceder às funcionalidades autorizadas ao seu papel.

### 4.2. Perfil

**Pré-condições**
- O utilizador tem sessão iniciada.

**Pós-condições**
- Os dados do perfil são apresentados ou atualizados.
- As alterações ficam associadas à conta autenticada.

### 4.3. Listas pessoais

**Pré-condições**
- O utilizador tem sessão iniciada.
- A lista a alterar pertence à sua conta.
- Os produtos adicionados existem no catálogo.

**Pós-condições**
- A lista é criada, atualizada ou eliminada.
- As associações entre a lista e os produtos são atualizadas.
- Outro utilizador não obtém acesso à lista privada.

### 4.4. Catálogo e produtos

**Pré-condições**
- O utilizador tem sessão iniciada.
- O produto existe no catálogo para consulta.

**Pós-condições**
- A aplicação apresenta os dados disponíveis.
- A informação de segurança é apresentada de acordo com os registos existentes.

### 4.5. Fichas de segurança

**Pré-condições**
- O utilizador tem sessão iniciada para consultar.
- O administrador tem permissões para criar ou alterar registos.
- O produto associado existe.

**Pós-condições**
- O registo da FDS fica associado ao produto.
- O documento PDF pode ser consultado quando existe.
- O estado de validação identifica a situação do registo.

### 4.6. Incompatibilidades

**Pré-condições**
- Os dois produtos existem.
- Para criar ou validar registos é necessária permissão administrativa.
- A fonte e a classificação devem ser identificadas.

**Pós-condições**
- A incompatibilidade fica associada ao par de produtos.
- O seu estado de validação fica registado.
- Os alertas podem considerar esta informação quando os produtos estão associados ao mesmo local.

### 4.7. Locais e armazenamento

**Pré-condições**
- O administrador tem sessão iniciada para operações de gestão.
- O produto e o local existem.
- A quantidade e a unidade são fornecidas.

**Pós-condições**
- O registo de armazenamento é criado, atualizado ou eliminado.
- A consulta do inventário reflete os registos existentes.

### 4.8. Importação PubChem

**Pré-condições**
- Existe uma pesquisa ou candidato proveniente do PubChem.
- O administrador tem sessão iniciada para consultar, editar ou decidir sobre candidatos.

**Pós-condições**
- O candidato fica registado.
- A decisão administrativa fica associada ao candidato.
- Quando aprovado, pode ser criado o respetivo produto no catálogo.
- Quando rejeitado, o candidato permanece identificado como rejeitado.

### 4.9. Integrações NIST, ECHA e CAMEO

**Pré-condições**
- A funcionalidade correspondente está disponível.
- A fonte externa ou o ficheiro necessário pode ser consultado.
- Para operações administrativas de importação é exigida a permissão adequada.

**Pós-condições**
- A informação é apresentada ou processada de acordo com a operação implementada.
- A fonte deve ser identificada sempre que possível.
- Os dados que não foram importados ou validados não devem ser tratados como informação confirmada.

## 5. Considerações finais

As entradas e saídas do ChemSafe variam conforme o papel do utilizador e a funcionalidade utilizada.

A consulta de informação é disponibilizada aos utilizadores autenticados, enquanto as operações de gestão de locais, armazenamento, FDS, incompatibilidades e candidatos PubChem estão sujeitas a permissões administrativas, de acordo com a implementação.

# ChemSafe — Requisitos e Guia de Instalação

## 1. Descrição

O ChemSafe é uma aplicação web destinada à consulta e gestão de substâncias químicas, respetivas propriedades físico-químicas, perigos, Fichas de Dados de Segurança (FDS), incompatibilidades e locais de armazenamento.

A aplicação segue uma arquitetura dividida em três componentes principais:

- **Frontend:** interface gráfica utilizada pelos utilizadores;
- **Backend:** servidor responsável pela lógica da aplicação, autenticação, validação e comunicação com a base de dados e fontes externas;
- **Base de dados:** sistema de armazenamento da informação, implementado em MySQL.

Este documento apresenta os requisitos necessários para executar o projeto e descreve o processo de instalação e inicialização num ambiente Windows.

## 2. Requisitos do sistema

### 2.1. Requisitos obrigatórios

| Componente | Requisito |
|---|---|
| Sistema operativo | Windows 10 ou superior |
| Runtime | Node.js 22.12.0 ou superior (recomendado) |
| Gestor de pacotes | npm, incluído na instalação do Node.js |
| Sistema de gestão de bases de dados | MySQL Server 8.0 ou superior |
| Navegador | Navegador web atualizado |
| Ligação à Internet | Necessária para instalar dependências e utilizar as integrações externas |

### 2.2. Ferramentas recomendadas

| Ferramenta | Finalidade |
|---|---|
| Visual Studio Code | Edição e manutenção do código-fonte |
| MySQL Workbench | Administração, consulta e execução de scripts SQL |
| Git | Controlo de versões e obtenção do projeto |
| PowerShell | Execução de comandos e operações de instalação |

## 3. Tecnologias utilizadas

| Componente | Tecnologia |
|---|---|
| Frontend | React 19 |
| Ferramenta de desenvolvimento frontend | Vite 8 |
| Linguagem principal | JavaScript |
| Backend | Node.js |
| Servidor HTTP | Express 5 |
| Base de dados | MySQL 8 |
| Ligação à base de dados | mysql2 |
| Autenticação | JSON Web Token (JWT) |
| Proteção de palavras-passe | bcryptjs |
| Comunicação HTTP | Fetch API (JavaScript nativo) |

## 4. Obtenção do projeto

O código-fonte encontra-se disponível no repositório GitHub:

https://github.com/TiagoCosta487/ChemSafe

Para obter o projeto através do Git, executar no PowerShell:

```powershell
git clone https://github.com/TiagoCosta487/ChemSafe.git
```

De seguida, entrar na diretoria do projeto:

```powershell
cd ChemSafe
```

Em alternativa, pode ser descarregado o projeto em formato ZIP através do GitHub e extraído para uma diretoria local.

## 5. Configuração da base de dados

### 5.1. Preparação do MySQL

1. Instalar e iniciar o MySQL Server 8.0 ou superior.
2. Abrir o MySQL Workbench e estabelecer ligação ao servidor.
3. Preparar a base de dados utilizada pelo projeto, com o nome `chemsafe`.
4. Executar os scripts de criação da estrutura principal e das estruturas complementares, respeitando as dependências entre tabelas.

O script `01_Schema.sql` cria a estrutura principal da base de dados, constituída pelas 11 tabelas fundamentais.

### 5.2. Scripts de criação da estrutura

Os seguintes scripts devem ser executados numa instalação nova, pela ordem apresentada:

| Ordem | Script | Finalidade |
|---|---|---|
| 1 | `01_Schema.sql` | Criação das 11 tabelas fundamentais. |
| 2 | `08_Importacao_PubChem.sql` | Criação da estrutura de gestão de candidatos provenientes do PubChem. |
| 3 | `10_Dados_NIST.sql` | Criação das estruturas de associação e armazenamento de informação do NIST. |
| 4 | `11_Estruturas_ECHA.sql` | Criação das estruturas de informação regulatória da ECHA. |
| 5 | `12_Referencias_Armazenamento.sql` | Criação da estrutura de referências documentais dos locais de armazenamento. |

A execução de `01_Schema.sql` deve preceder os restantes scripts, uma vez que estes dependem de tabelas principais, nomeadamente `Conta`, `ProdutoQuimico` e `LocalArmazenamento`.

### 5.3. Scripts complementares e de demonstração

Os restantes scripts têm finalidades distintas e não são todos necessários para a instalação normal:

| Script | Finalidade |
|---|---|
| `02_Dados_Teste.sql` | Insere dados demonstrativos para preparar um ambiente de teste. Não deve ser executado na base de dados principal sem revisão. |
| `03_Verificação.sql` | Contém consultas de verificação da estrutura e dos dados. |
| `04_Queries.sql` | Apresenta exemplos de consultas SQL. |
| `05_Procedures.sql` | Define procedimentos armazenados para operações de consulta. Não são utilizados diretamente pelo backend atual. |
| `06_Functions.sql` | Define funções armazenadas auxiliares. Não são utilizadas diretamente pelo backend atual. |
| `07_Validacoes_Backend.sql` | Contém informação sobre validações asseguradas pelo backend; não cria triggers. |
| `09_Compostos_Exemplo.sql` | Insere cinco compostos químicos adicionais para demonstração. É opcional. |

Os scripts de dados demonstrativos devem ser utilizados apenas quando se pretende preparar um ambiente de teste ou de demonstração.

**Nota:** Os comandos `CREATE TABLE IF NOT EXISTS` não atualizam automaticamente estruturas que já existam. Por esse motivo, estes scripts destinam-se à instalação das estruturas em bases de dados novas e não substituem procedimentos de migração. Não se devem executar novamente scripts de criação ou inserção de dados indiscriminadamente numa base de dados que já contenha informação.

### 5.4. Criar o primeiro administrador

Depois de registar a conta na aplicação, executar no MySQL:

```sql
USE chemsafe;
UPDATE Conta SET papel = 'administrador' WHERE email = 'o_teu_email@exemplo.pt';
```

## 6. Configuração do backend

O backend utiliza um ficheiro de configuração .env, localizado na diretoria backend, para armazenar os parâmetros de ligação à base de dados e as definições de autenticação.

O projeto inclui um ficheiro modelo denominado backend/.env.example.

Na primeira execução do launcher, caso o ficheiro backend/.env não exista, este é criado automaticamente a partir do modelo. O launcher termina nessa primeira execução para permitir a configuração.

O ficheiro backend/.env deve conter as seguintes variáveis:

DB_HOST=localhost
DB_PORT=3306
DB_USER=utilizador_mysql
DB_PASSWORD=colocar_a_palavra_passe
DB_NAME=chemsafe
JWT_SECRET=substituir_por_uma_chave_secreta_forte
PORT=3000

As variáveis permitem configurar:

DB_HOST: endereço do servidor MySQL;

DB_PORT: porta de comunicação do MySQL;

DB_USER: utilizador utilizado na ligação à base de dados;

DB_PASSWORD: palavra-passe desse utilizador;

DB_NAME: nome da base de dados;

JWT_SECRET: chave secreta utilizada na assinatura dos tokens de autenticação;

PORT: porta utilizada pelo servidor backend.

Os valores devem ser adaptados ao ambiente de instalação. A variável JWT_SECRET deve conter uma chave secreta forte e única.

O ficheiro .env contém credenciais e informação sensível, pelo que não deve ser partilhado nem publicado no repositório. O ficheiro .env.example serve apenas como modelo de configuração.

## 7. Instalação das dependências

O projeto possui ficheiros `package-lock.json` nas diretorias `backend` e `frontend`, permitindo instalar as versões de dependências registadas.

A instalação pode ser efetuada manualmente através do PowerShell.

**Backend:**

```powershell
cd backend
npm ci
```

**Frontend:**

```powershell
cd ..\frontend
npm ci
```

O comando `npm ci` instala as dependências de acordo com o respetivo ficheiro de bloqueio (`package-lock.json`).

Em alternativa, o launcher do projeto trata da instalação das dependências quando as respetivas diretorias `node_modules` ainda não existem.


## 8. Inicialização da aplicação

Na diretoria principal do projeto, executar o ficheiro:

```text
Iniciar_ChemSafe.bat
```

O launcher automatiza o arranque da aplicação e executa as seguintes operações:

1. Verifica se o Node.js e o npm estão disponíveis;
2. Verifica a existência do ficheiro `backend/.env`;
3. Caso o ficheiro não exista, cria-o a partir de `backend/.env.example` e termina a execução para permitir a configuração;
4. Instala as dependências do backend e do frontend, caso as respetivas diretorias `node_modules` ainda não existam;
5. Inicia o servidor backend;
6. Inicia o servidor de desenvolvimento frontend através do Vite;
7. Abre automaticamente a aplicação no navegador.

Quando o ficheiro `.env` é criado pela primeira vez, é necessário configurar as credenciais do MySQL e a chave JWT e executar novamente o launcher.

A aplicação pode também ser iniciada manualmente, executando os comandos `npm start` na diretoria `backend` e `npm run dev` na diretoria `frontend`, em terminais separados.

O launcher abre duas janelas de terminal distintas, uma para o backend e outra para o frontend. Ambas devem permanecer abertas enquanto a aplicação estiver em execução. Para terminar a aplicação, devem ser fechadas as duas janelas.

## 9. Endereços locais

Depois da inicialização, os serviços ficam disponíveis nos seguintes endereços:

| Serviço | Endereço |
|---|---|
| Interface frontend | http://localhost:5173 |
| Servidor backend | http://localhost:3000 |

As janelas de terminal abertas pelo launcher devem permanecer em execução enquanto a aplicação estiver a ser utilizada.

## 10. Resolução de problemas

### 10.1. Node.js ou npm não encontrados

Verificar se o Node.js está instalado e se foi adicionado às variáveis de ambiente do sistema.

Executar no PowerShell:

```powershell
node --version
npm --version
```

Se os comandos não forem reconhecidos, instalar ou corrigir a instalação do Node.js.

### 10.2. Ficheiro `.env` inexistente

Confirmar se o ficheiro `backend/.env` existe e se contém todas as variáveis necessárias.

Verificar especialmente as credenciais MySQL, o nome da base de dados e a chave JWT.

### 10.3. Erro de ligação à base de dados

Verificar se:

- O MySQL Server está iniciado;
- A base de dados `chemsafe` existe;
- As credenciais configuradas no ficheiro `.env` estão corretas;
- O endereço e a porta do servidor MySQL estão corretos;
- As tabelas necessárias foram criadas.

### 10.4. Erro na instalação das dependências

Executar `npm ci` manualmente nas diretorias `backend` e `frontend`, verificando as mensagens de erro apresentadas no terminal.

Confirmar também que existe uma ligação à Internet e que a versão do Node.js é compatível com as dependências do projeto.

### 10.5. A aplicação não abre no navegador

Confirmar se os servidores frontend e backend foram iniciados sem erros e se as portas 5173 e 3000 não estão a ser utilizadas por outros processos.

---

**ChemSafe — Projeto académico de Introdução à Engenharia de Software Industrial.**

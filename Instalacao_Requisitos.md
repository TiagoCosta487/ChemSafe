# ChemSafe — Requisitos e Guia de Instalação

## 1. Descrição

O ChemSafe é uma aplicação web destinada à consulta e gestão de substâncias químicas, respetivos perigos, fichas de dados de segurança, incompatibilidades químicas e locais de armazenamento.

A aplicação é constituída por um frontend, um backend e uma base de dados MySQL.

## 2. Requisitos do sistema

### Software obrigatório

- Windows 10 ou superior.
- Node.js (versão LTS compatível com o Vite 8).
- npm (incluído na instalação do Node.js).
- MySQL Server 8.0 ou superior.
- Navegador web atualizado.

### Software recomendado

- Visual Studio Code — edição do código.
- MySQL Workbench — administração e consulta da base de dados.

## 3. Tecnologias utilizadas

| Componente | Tecnologia |
|---|---|
| Frontend | React 19 |
| Ferramenta de desenvolvimento frontend | Vite 8 |
| Backend | Node.js |
| Servidor HTTP | Express 5 |
| Base de dados | MySQL |
| Ligação à base de dados | mysql2 |
| Autenticação | JSON Web Token (JWT) |
| Encriptação de palavras-passe | bcryptjs |
| Comunicação HTTP | Axios |

## 4. Obter o projeto

Clonar o repositório GitHub:

```powershell
git clone https://github.com/TiagoCosta487/ChemSafe.git
```

Entrar na pasta do projeto:

```powershell
cd ChemSafe
```

## 5. Configuração da base de dados

1. Instalar e iniciar o MySQL Server.
2. Abrir o MySQL Workbench e estabelecer ligação ao servidor.
3. Criar a base de dados `chemsafe`.
4. Executar os scripts SQL existentes em `database/scripts`, respeitando as dependências entre tabelas e os comentários de cada script.

Os scripts disponíveis incluem:

- `01_Schema.sql` — estrutura da base de dados.
- `02_Dados_Teste.sql` — dados de teste.
- `03_Verificação.sql` — verificações da base de dados.
- `04_Queries.sql` — consultas SQL.
- `05_Procedures.sql` — procedimentos armazenados.
- `06_Functions.sql` — funções.
- `07_Triggers.sql` — triggers.
- `08_Importacao_PubChem.sql` — suporte à importação PubChem.
- `09_Compostos_Exemplo.sql` — compostos de exemplo.
- `10_Dados_NIST.sql` — dados NIST.
- `11_Estruturas_ECHA.sql` — estruturas ECHA.
- `12_Referencias_Armazenamento.sql` — referências de armazenamento.

**Nota:** Os scripts devem ser executados de acordo com o estado e a versão do esquema da base de dados. Não executar novamente scripts de criação ou inserção de dados numa base de dados já configurada sem verificar previamente o seu conteúdo.

## 6. Configuração do backend

Na pasta `backend`, criar um ficheiro chamado `.env`.

Este ficheiro deve conter as variáveis de configuração necessárias à ligação MySQL e à autenticação JWT.

Exemplo de configuração:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=colocar_a_palavra_passe
DB_NAME=chemsafe
DB_PORT=3306
JWT_SECRET=colocar_uma_chave_secreta_forte
PORT=3000
```

Os nomes das variáveis devem corresponder aos utilizados no código do backend.

Não partilhar nem publicar o ficheiro `.env`.

## 7. Instalação das dependências

O projeto contém ficheiros `package-lock.json` para o backend e frontend.

As dependências são instaladas automaticamente pelo launcher quando as respetivas pastas `node_modules` ainda não existem.

Também é possível instalá-las manualmente.

Backend:

```powershell
cd backend
npm ci
```

Frontend:

```powershell
cd ..\frontend
npm ci
```

## 8. Iniciar a aplicação

Na pasta principal do projeto, executar:

```text
Iniciar_ChemSafe.bat
```

O launcher:

1. Verifica a instalação do Node.js e npm.
2. Confirma a existência do ficheiro `backend/.env`.
3. Instala as dependências em falta.
4. Inicia o servidor backend.
5. Inicia o frontend através do Vite.
6. Abre automaticamente a aplicação no navegador.

## 9. Endereços locais

| Serviço | Endereço |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:3000 |

As janelas de terminal do backend e frontend devem permanecer abertas durante a utilização da aplicação.

## 10. Resolução de problemas

### Node.js ou npm não encontrados

Instalar o Node.js e confirmar a instalação através de:

```powershell
node --version
npm --version
```

### Ficheiro backend/.env inexistente

Criar o ficheiro `backend/.env` e preencher as configurações necessárias.

### Erro de ligação à base de dados

Verificar se:

- O MySQL Server está iniciado.
- A base de dados `chemsafe` existe.
- As credenciais no ficheiro `.env` estão corretas.
- A porta e o endereço do servidor estão corretos.

### Erro na instalação das dependências

Executar `npm ci` manualmente nas pastas `backend` e `frontend`, verificando as mensagens de erro apresentadas.

---

**ChemSafe — Projeto académico de Engenharia Informática.**
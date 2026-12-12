
@echo off
setlocal

title ChemSafe - Inicializacao

REM Ir para a pasta principal do projeto
cd /d "%~dp0"

echo.
echo ==========================================
echo              CHEMSAFE
echo       Inicializacao da aplicacao
echo ==========================================
echo.

REM Verificar Node.js
where node >nul 2>nul

if errorlevel 1 (
    echo ERRO: Node.js nao esta instalado.
    echo Instala o Node.js antes de iniciar o ChemSafe.
    echo.
    pause
    exit /b 1
)

REM Verificar npm
where npm >nul 2>nul

if errorlevel 1 (
    echo ERRO: npm nao foi encontrado.
    echo Verifica a instalacao do Node.js.
    echo.
    pause
    exit /b 1
)

echo Node.js:
node --version

echo.
echo npm:
npm --version

echo.

REM Verificar ficheiro de configuracao do backend
if not exist "backend\.env" (
    echo ERRO: O ficheiro backend\.env nao existe.

    if exist "backend\.env.example" (
        echo.
        echo Foi encontrado o ficheiro .env.example.
        echo Copia-o para backend\.env e configura os dados
        echo de acesso ao MySQL e a chave JWT.
    ) else (
        echo.
        echo Cria o ficheiro backend\.env com a configuracao
        echo necessaria para a ligacao a base de dados.
    )

    echo.
    pause
    exit /b 1
)

REM Instalar dependencias do backend, se necessario
if not exist "backend\node_modules" (
    echo A instalar dependencias do backend...
    cd /d "%~dp0backend"
    call npm ci

    if errorlevel 1 (
        echo.
        echo ERRO ao instalar as dependencias do backend.
        pause
        exit /b 1
    )
)

REM Instalar dependencias do frontend, se necessario
if not exist "frontend\node_modules" (
    echo A instalar dependencias do frontend...
    cd /d "%~dp0frontend"
    call npm ci

    if errorlevel 1 (
        echo.
        echo ERRO ao instalar as dependencias do frontend.
        pause
        exit /b 1
    )
)

REM Iniciar o backend
echo.
echo A iniciar o backend...
start "ChemSafe - Backend" cmd /k "cd /d ""%~dp0backend"" && npm start"

REM Pequena pausa para permitir o arranque do backend
timeout /t 3 /nobreak >nul

REM Iniciar o frontend
echo A iniciar o frontend...
start "ChemSafe - Frontend" cmd /k "cd /d ""%~dp0frontend"" && npm run dev -- --host 127.0.0.1"

REM Abrir a aplicacao no navegador
timeout /t 3 /nobreak >nul

start "" "http://localhost:5173"

echo.
echo ==========================================
echo       CHEMSAFE INICIADO
echo ==========================================
echo.
echo Backend:  http://localhost:3000
echo Frontend: http://localhost:5173
echo.
echo Mantem as duas janelas abertas enquanto
echo estiveres a utilizar a aplicacao.
echo.
echo Para terminar, fecha as duas janelas.
echo.

exit /b 0

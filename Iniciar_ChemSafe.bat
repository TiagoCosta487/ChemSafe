@'
@echo off
setlocal
cd /d "%~dp0"
title ChemSafe - Inicializacao

where node >nul 2>nul || (echo ERRO: Node.js nao encontrado.& pause & exit /b 1)
where npm >nul 2>nul || (echo ERRO: npm nao encontrado.& pause & exit /b 1)

if not exist "backend\.env" (
    if not exist "backend\.env.example" (
        echo ERRO: backend\.env.example nao encontrado.
        pause
        exit /b 1
    )
    copy "backend\.env.example" "backend\.env" >nul
    echo Configuracao criada em backend\.env.
    echo Edita esse ficheiro antes de iniciar novamente.
    pause
    exit /b 0
)

if not exist "backend\node_modules" (
    echo A instalar dependencias do backend...
    pushd backend
    call npm ci
    if errorlevel 1 (popd & pause & exit /b 1)
    popd
)

if not exist "frontend\node_modules" (
    echo A instalar dependencias do frontend...
    pushd frontend
    call npm ci
    if errorlevel 1 (popd & pause & exit /b 1)
    popd
)

echo A iniciar backend...
start "ChemSafe - Backend" /D "%~dp0backend" cmd.exe /k "npm start"

timeout /t 3 /nobreak >nul

echo A iniciar frontend...
start "ChemSafe - Frontend" /D "%~dp0frontend" cmd.exe /k "npm run dev -- --host 127.0.0.1"

timeout /t 3 /nobreak >nul

start "" "http://localhost:5173"

echo.
echo ChemSafe iniciado.
echo Backend: http://localhost:3000
echo Frontend: http://localhost:5173
echo Mantem as janelas do backend e frontend abertas.
echo.
exit /b 0
'@ | Set-Content -Encoding ASCII .\Iniciar_ChemSafe.bat
@echo off
REM Script para iniciar o CRM ARX Partners no Windows

echo ========================================
echo  CRM ARX Partners
echo  Iniciando o Sistema...
echo ========================================

REM Abrir backend
cd backend
start cmd /k npm start

REM Aguardar um pouco para o backend iniciar
timeout /t 3 /nobreak

REM Volta para a pasta de projeto e abre frontend
cd ..
cd frontend
start cmd /k npm run dev

echo.
echo ========================================
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo ========================================
echo.
echo Duas janelas devem abrir em breve.
echo Acesse http://localhost:3000 no navegador!

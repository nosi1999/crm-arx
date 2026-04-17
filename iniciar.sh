#!/bin/bash

echo "========================================"
echo "  CRM ARX Partners"
echo "  Iniciando o Sistema..."
echo "========================================"
echo ""

# Iniciar backend
echo "Iniciando Backend na porta 5000..."
cd backend
npm start &
BACKEND_PID=$!

# Aguardar um pouco
sleep 3

# Voltar e iniciar frontend
cd ..
echo "Iniciando Frontend na porta 3000..."
cd frontend
npm run dev &
FRONTEND_PID=$!

echo ""
echo "========================================"
echo "Backend: http://localhost:5000"
echo "Frontend: http://localhost:3000"
echo "========================================"
echo ""
echo "Abra http://localhost:3000 no navegador!"
echo ""
echo "Para parar o sistema, pressione Ctrl+C"
echo ""

# Manter o script rodando
wait $BACKEND_PID $FRONTEND_PID

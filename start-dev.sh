#!/bin/bash

echo "🚀 Iniciando SGP Frontend..."
echo ""

cd frontend

echo "📦 Verificando node_modules..."
if [ ! -d "node_modules" ]; then
  echo "❌ node_modules não encontrado. Rodando npm install..."
  npm install
else
  echo "✅ node_modules encontrado"
fi

echo ""
echo "🌐 Iniciando servidor Vite na porta 3000..."
echo ""
echo "👉 Abra seu navegador em: http://localhost:3000"
echo ""

npm run dev

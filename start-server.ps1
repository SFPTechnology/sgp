# Script para iniciar o servidor de desenvolvimento

Write-Host ""
Write-Host "🚀 Iniciando Servidor SGP..." -ForegroundColor Green
Write-Host ""

# Mudar para o diretório do projeto
cd "C:\Users\User\Documents\2026\Cohort\Imersão 30ABR2026\Projeto_1"

# Iniciar o servidor Node.js
Write-Host "✅ Servidor iniciando na porta 3000..." -ForegroundColor Green
Write-Host ""
Write-Host "👉 Abra seu navegador e acesse:" -ForegroundColor Yellow
Write-Host "   http://localhost:3000" -ForegroundColor Cyan
Write-Host ""
Write-Host "Pressione Ctrl+C para parar o servidor" -ForegroundColor Gray
Write-Host ""

node server.js

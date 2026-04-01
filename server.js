const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const FRONTEND_DIR = path.join(__dirname, 'frontend');

const server = http.createServer((req, res) => {
  // Log da requisição
  console.log(`📍 ${req.method} ${req.url}`);

  // Rota raiz - servir index-simple.html
  if (req.url === '/' || req.url === '') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    fs.createReadStream(path.join(FRONTEND_DIR, 'index-simple.html')).pipe(res);
    return;
  }

  // Servir arquivos estáticos do frontend
  const filePath = path.join(FRONTEND_DIR, req.url);

  fs.stat(filePath, (err, stats) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('❌ Arquivo não encontrado: ' + req.url);
      return;
    }

    if (stats.isDirectory()) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('❌ É um diretório, não arquivo');
      return;
    }

    // Determinar content-type
    const ext = path.extname(filePath).toLowerCase();
    let contentType = 'application/octet-stream';

    switch(ext) {
      case '.html': contentType = 'text/html; charset=utf-8'; break;
      case '.js': contentType = 'application/javascript'; break;
      case '.css': contentType = 'text/css'; break;
      case '.json': contentType = 'application/json'; break;
      case '.png': contentType = 'image/png'; break;
      case '.jpg': contentType = 'image/jpeg'; break;
      case '.gif': contentType = 'image/gif'; break;
      case '.svg': contentType = 'image/svg+xml'; break;
    }

    res.writeHead(200, { 'Content-Type': contentType });
    fs.createReadStream(filePath).pipe(res);
  });
});

server.listen(PORT, () => {
  console.log('');
  console.log('🚀 Servidor SGP iniciado!');
  console.log('');
  console.log(`✅ Acesse: http://localhost:${PORT}`);
  console.log('');
  console.log('Formulários disponíveis:');
  console.log('  📋 Story 1.1 - Setup Form');
  console.log('  📋 Story 1.2 - 5W2H Form');
  console.log('');
  console.log('💡 Pressione Ctrl+C para parar o servidor');
  console.log('');
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`❌ Porta ${PORT} já está em uso!`);
    console.error('Tente: node server.js (em outro terminal)');
    process.exit(1);
  }
  throw err;
});

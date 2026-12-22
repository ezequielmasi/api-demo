const http = require('http');

function createServer() {
  return http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok' }));
  });
}

if (require.main === module) {
  createServer().listen(3000, () => console.log('API escuchando en :3000'));
}

module.exports = { createServer };

const http = require('http');
const fs = require('fs');

let posts = ["Admin: Bem-vindo ao PS3 Revival!"];

http.createServer((req, res) => {
    if (req.url === '/api') {
        res.setHeader('Content-Type', 'text/plain; charset=utf-8');
        if (req.method === 'POST') {
            let body = '';
            req.on('data', chunk => body += chunk);
            req.on('end', () => {
                if (body.trim()) {
                    posts.unshift(body.trim().substring(0, 200));
                    if (posts.length > 30) posts.pop();
                }
                res.end("OK");
            });
        } else {
            res.end(posts.join('\n'));
        }
    } else {
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.end(fs.readFileSync('index.html'));
    }
}).listen(process.env.PORT || 3000);


const http = require('http');

let posts = ["Admin: Bem-vindo ao PS3 Revival!"];

http.createServer((req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST');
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
}).listen(process.env.PORT || 3000);

const http = require('http');
const fs = require('fs');

let data = {
    posts: [
        { id: 1, autor: "Admin", tag: "OWNER", tempo: "Agora", texto: "Bem-vindo ao PS3 Revival! Digite seu nome e comece a postar.", gg: 1 }
    ],
    chat: [
        { autor: "Admin", tag: "OWNER", texto: "Chat global liberado! Mande um salve." }
    ],
    usuarios: ["Admin"]
};

http.createServer((req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    if (req.url === '/api/dados') {
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify(data));
    } else if (req.url === '/api/post' && req.method === 'POST') {
        let body = '';
        req.on('data', c => body += c);
        req.on('end', () => {
            const p = JSON.parse(body);
            data.posts.unshift({ id: Date.now(), autor: p.autor, tag: "PLAYER", tempo: "Agora", texto: p.texto, gg: 0 });
            if (!data.usuarios.includes(p.autor)) data.usuarios.push(p.autor);
            res.end("OK");
        });
    } else if (req.url === '/api/gg' && req.method === 'POST') {
        let body = '';
        req.on('data', c => body += c);
        req.on('end', () => {
            const post = data.posts.find(x => x.id == body);
            if (post) post.gg++;
            res.end("OK");
        });
    } else if (req.url === '/api/chat' && req.method === 'POST') {
        let body = '';
        req.on('data', c => body += c);
        req.on('end', () => {
            const c = JSON.parse(body);
            data.chat.push({ autor: c.autor, tag: "PLAYER", texto: c.texto });
            if (data.chat.length > 40) data.chat.shift();
            if (!data.usuarios.includes(c.autor)) data.usuarios.push(c.autor);
            res.end("OK");
        });
    } else {
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.end(fs.readFileSync('index.html'));
    }
}).listen(process.env.PORT || 3000);


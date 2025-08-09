import { createServer } from 'node:http';

    const  server = createServer((request, response) => {
        response.write('bem-vindo')

        return response.end()
    
});

server.listen(3333);

// $ node --watch server.js


// const server2 = createServer((req, res) => {
//   res.writeHead(200, { 'Content-Type': 'text/plain' });
//   res.end('Olá, Mundo!\n');
// });

// const port = 3000;
// server2.listen(port, () => {
//   console.log(`Servidor rodando em http://localhost:${port}`);
// });


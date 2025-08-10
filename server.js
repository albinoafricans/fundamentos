/// CRIANDO SERVIDOR DE FORMA NATIVA

// import { createServer } from 'node:http';

//     const  server = createServer((request, response) => {
//         response.write('bem-vindo')

//         return response.end()
    
// });

// server.listen(3333);

// $ node --watch server.js

// const server-2 = createServer((req, res) => {
//   res.writeHead(200, { 'Content-Type': 'text/plain' });
//   res.end('Olá, testando dois servidores ao mesmo tempo em portas distintas!\n');
// });

// const port = 3000;
// server-2.listen(port, () => {
//   console.log(`Servidor rodando em http://localhost:${port}`);
// });


/// CRIANDO SERVIDOR PELO FASTIFY

import { fastify } from 'fastify';
import { DatabaseMemory } from './database-memory.js';

const server = fastify()

// Banco de dados em MEMÓRIA

const database = new DatabaseMemory()


// ROTAS

server.post('/videos', (req, res) => {
    database.create({
        title: 'fome de viver',
        description: 'trilha do bauhaus com david bowie e catarine deneuve',
        duration: 180,
    })

    console.log(database.list())

    return res.status(201).send()
})



server.get('/videos', () => {
    return ''
})

server.put('/videos/:id', () => {
    return 'oi bb!'
})

server.delete('/videos/:id', () => {
    return 'oi bb!'
})

server.listen({
    port: 3333,
});
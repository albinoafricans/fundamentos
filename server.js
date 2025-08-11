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

server.listen({
    port: 3333,
});

// instanciamos Banco de dados em MEMÓRIA

const database = new DatabaseMemory()


// criação das ROTAS

server.post('/videos', (req, res) => {
    const { title, description, duration } = req.body
    
    database.create({
        title,
        description,
        duration,
    })

    return res.status(201).send()
    // return res.statusCode
})

server.get('/videos', (req, res) => {
    const search = req.query.search
    
    const videos = database.list(search)

    return videos
})

server.put('/videos/:id', (req, res) => {
    const videoId = req.params.id
    const { title, description, duration } = req.body
    
    database.update(videoId, {
        title,
        description,
        duration,
    })

    return res.status(204).send()
})

server.delete('/videos/:id', (req, res) => {
    const videoId = req.params.id

    database.delete(videoId)

    return res.status(204).send()
})


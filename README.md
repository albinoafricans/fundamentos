# diário de bordo

Aula de como criar do zero uma API Rest usando NodeJs persistindo em memória e o Postgres

[Como sair do ZERO em Node.js em apenas UMA aula](https://www.youtube.com/watch?v=hHM-hr9q4mo&t=254s)

## configuração do package.json

No arquivo package.json, o campo "type" deve ser configurado como "module" para habilitar o suporte a ES Modules (ESM) e commonjs para utilizar o sistema de módulos tradicional do Node.js. Se o campo "type" não estiver presente ou estiver configurado como "commonjs", o Node.js interpretará os arquivos .js como módulos CommonJS. 
Explicação:

    "type": "module":
    Ao definir "type" como "module", você está indicando ao Node.js que todos os arquivos .js no seu projeto, a menos que tenham a extensão .cjs, devem ser tratados como módulos ES (ECMAScript Modules). Isso permite que você use a sintaxe de importação e exportação moderna do JavaScript em seus arquivos. 

    "type": "commonjs" ou ausência do campo:
    Se o campo "type" for definido como "commonjs" ou se ele não estiver presente no package.json, o Node.js tratará todos os arquivos .js como módulos CommonJS. Isso significa que você precisará usar a sintaxe require e module.exports para importar e exportar módulos. 
    rquivos. 

## fastify vs express

o Fastify é conhecido por seu desempenho superior e arquitetura otimizada, enquanto o Express se destaca pela sua simplicidade e amplo ecossistema.

[Express.js vs Fastify: Uma comparação aprofundada de frameworks](https://betterstack-com.translate.goog/community/guides/scaling-nodejs/fastify-express/?_x_tr_sl=en&_x_tr_tl=pt&_x_tr_hl=pt&_x_tr_pto=tc)

## [], {} e ()

[]  Array       Armazenar uma lista ordenada de valores

{}  Objeto      Armazenar pares chave-valor

()  Parênteses  Agrupar expressões, invocar funções

[Qual a diferença entre [] e {} em JavaScript (diferença entre array e objeto)](https://horadecodar.com.br/qual-a-diferenca-entre-e-em-javascript/)


## estrutura de dados
database_name
Em JavaScript, Set e Map são estruturas de dados que oferecem maneiras distintas de armazenar e manipular dados. Um Set armazena valores únicos, enquanto um Map armazena pares chave-valor. Ambas as estruturas são coleções iteráveis, o que significa que você pode percorrer seus elementos usando loops como for...of ou forEach.

### Set

Armazena valores únicos.

Um Set só permite que um valor seja armazenado uma vez. Se você tentar adicionar um valor duplicado, ele será ignorado. 

Operações:

    - new Set([iterable]): Cria um novo Set, opcionalmente inicializado com valores de um iterável (como um array). 
    - add(value): Adiciona um valor ao Set. Se o valor já existir, a operação é ignorada e retorna o próprio Set.
    - delete(value): Remove um valor do Set. Retorna true se o valor foi encontrado e removido, caso contrário, retorna false.
    - has(value): Verifica se um valor existe no Set. Retorna true se existir, false caso contrário. 
    - clear(): Remove todos os elementos do Set. 
    - size: Retorna o número de elementos no Set. 

Exemplos:

  const meuSet = new Set();
  meuSet.add(1);
  meuSet.add(2);
  meuSet.add(2); // Ignorado, pois já existe
  console.log(meuSet.has(2)); // true
  console.log(meuSet.size); // 2
  meuSet.delete(1);
  console.log(meuSet.size); // 1

### Map

Armazena pares chave-valor.

Um Map armazena dados em pares, onde cada chave é associada a um valor específico.

Chaves de qualquer tipo:

Diferente dos objetos JavaScript, as chaves em um Map podem ser de qualquer tipo de dado, incluindo objetos e até mesmo outros mapas. 

Operações:

    - new Map(): Cria um novo Map. 
    - set(key, value): Adiciona um par chave-valor ao Map. 
    - get(key): Retorna o valor associado à chave. Se a chave não existir, retorna undefined. 
    - has(key): Verifica se uma chave existe no Map. Retorna true se existir, false caso contrário. 
    - delete(key): Remove um par chave-valor do Map. Retorna true se a chave foi encontrada e removida, caso contrário, retorna false. 
    - clear(): Remove todos os pares chave-valor do Map. 
    - size: Retorna o número de pares chave-valor no Map. 

Iteração:

    forEach(callbackFn): 
    Executa uma função para cada par chave-valor no Map. A função recebe o valor, a chave e o próprio Map como argumentos. 

    for...of loop: 
    Permite iterar sobre os pares chave-valor do Map, por exemplo, for (const [key, value] of meuMap) { ... }. 

Exemplos:

  const meuMap = new Map();
  const obj = { id: 1 };
  meuMap.set("nome", "João");
  meuMap.set(obj, "objeto");
  console.log(meuMap.get("nome")); // "João"
  console.log(meuMap.get(obj)); // "objeto"
  console.log(meuMap.has("nome")); // true
  console.log(meuMap.size); // 2
  meuMap.delete("nome");
  console.log(meuMap.size); // 1

[Estruturas de dados com JavaScript - Básico pra você usar agora!](https://www.youtube.com/watch?v=MweeZn1rR8s)

## variáveis de ambiente

Em Node.js, variáveis são declaradas com as palavras-chave var, let ou const, e o operador de atribuição = é usado para dar um valor a elas. Para variáveis de ambiente, que são valores dinâmicos que afetam o comportamento do processo, utiliza-se o objeto process.env. Para gerenciar essas variáveis de forma mais organizada, especialmente em diferentes ambientes (desenvolvimento, produção), recomenda-se o uso do pacote dotenv, que permite armazenar as variáveis em um arquivo .env

Exemplos:

var nome = "João"; // Declara uma variável chamada "nome" e atribui a string "João"
let idade = 30; // Declara uma variável chamada "idade" e atribui o número 30
const PI = 3.14159; // Declara uma constante chamada "PI" com o valor 3.14159

console.log(nome); // Imprime o valor de "nome" (João)
console.log(idade); // Imprime o valor de "idade" (30)
console.log(PI); // Imprime o valor de "PI" (3.14159)


Como usar variáveis de ambiente:

Instale o pacote dotenv:
    npm install dotenv

Crie um arquivo .env na raiz do seu projeto:
    PORT=3000
    DATABASE_URL=mongodb://localhost:27017/mydb

Carregue as variáveis de ambiente no seu código:
    require('dotenv').config();

    const port = process.env.PORT;
    const dbUrl = process.env.DATABASE_URL;

    console.log(`Porta: ${port}`); // Imprime a porta definida no .env
    console.log(`URL do Banco de Dados: ${dbUrl}`); // Imprime a URL do banco de dados


Observações:

Variáveis de ambiente são úteis para armazenar informações sensíveis, como chaves de API, senhas, etc., que não devem ser incluídas no código fonte.
Evite adicionar o arquivo .env ao controle de versão (Git) usando .gitignore para proteger suas informações sensíveis, como recomendam blogs de desenvolvimento e sites de tecnologia.
O pacote dotenv permite que você defina variáveis de ambiente para diferentes ambientes (desenvolvimento, produção, etc.) criando arquivos .env.dev, .env.prod, etc. e carregando o arquivo apropriado com base na variável NODE_ENV, explica o [blog da Twilio](https://www.twilio.com/pt-br/blog/working-with-environment-variables-in-node-js-html)


## try catch

Em Node.js, o catch em rotas é usado para lidar com erros que ocorrem durante o processamento de requisições HTTP. Ele funciona em conjunto com o try...catch para capturar exceções lançadas em funções assíncronas ou síncronas, permitindo que o erro seja tratado de forma adequada, em vez de interromper a execução da aplicação.

Em Fastify, o tratamento de erros nas rotas é feito através de try...catch em conjunto com os hooks do Fastify, como onError. O uso de try...catch dentro do handler da rota permite capturar erros síncronos e assíncronos, enquanto o hook onError lida com erros globais do servidor.

Como funciona:

    1. try...catch nos handlers de rota:
        Dentro da função do handler da rota, você pode usar um bloco try...catch para capturar erros que ocorrem durante o processamento da requisição.
        Se um erro ocorrer dentro do bloco try, o controle é transferido para o bloco catch.
        No bloco catch, você pode lidar com o erro, como registrar o erro, enviar uma resposta de erro ao cliente ou chamar o próximo middleware. 
    2. onError hook:
        O hook onError é um hook global do Fastify que é acionado quando ocorre um erro não tratado em qualquer parte do ciclo de vida da requisição.
        Ele recebe três parâmetros: error (o erro), request (a requisição) e reply (a resposta).
        Dentro do hook onError, você pode implementar a lógica para lidar com erros globais, como enviar uma resposta de erro genérica, registrar o erro em um sistema de logs ou redirecionar o usuário para uma página de erro. 

Exemplos:

const fastify = require('fastify')({ logger: true })

// Hook para tratar erros
fastify.setErrorHandler(async (error, request, reply) => {
  fastify.log.error(error)
  reply.status(500).send({ error: 'Internal Server Error' })
})

fastify.get('/', async (request, reply) => {
  try {
    // Simulação de erro
    if (Math.random() > 0.5) {
      throw new Error('Erro aleatório')
    }
    reply.send({ message: 'Rota funcionando' })
  } catch (error) {
    // Captura o erro e envia uma resposta
    reply.status(500).send({ error: error.message })
  }
})

fastify.listen({ port: 3000 }, (err, address) => {
  if (err) {
    fastify.log.error(err)
    process.exit(1)
  }
  fastify.log.info(`Servidor rodando em ${address}`)
})

Vantagens:

    Tratamento de erros centralizado:
    O hook onError permite lidar com todos os erros não tratados em um único lugar, facilitando a manutenção e a depuração.
    Flexibilidade:
    O uso de try...catch dentro dos handlers oferece mais controle sobre o tratamento de erros específicos de cada rota.
    Segurança:
    Ao usar validação de entrada e tratamento de erros, você pode evitar que erros inesperados comprometam a segurança da sua aplicação.
    Melhora na experiência do usuário:
    Ao lidar com erros de forma adequada, você pode fornecer respostas mais informativas e úteis aos usuários.

Considerações:

    É importante registrar os erros para facilitar a depuração e o monitoramento da aplicação.
    O tratamento de erros deve ser consistente em toda a aplicação para garantir uma experiência uniforme para o usuário.
    Em produção, é recomendável usar um sistema de logging robusto para registrar os erros de forma mais detalhada.
    A validação de entrada é fundamental para evitar que erros de entrada afetem o funcionamento da aplicação.

[Conceitos de API, métodos HTTP e rotas no Node.js com Fastify ](https://www.youtube.com/watch?v=hvFIq1e8FY0)


## spread operator

O operador spread em JavaScript, representado por três pontos (...), é usado para expandir elementos iteráveis (como arrays ou objetos) em locais onde múltiplos elementos são esperados. Ele permite copiar arrays, mesclar objetos, e passar elementos de um array como argumentos individuais para funções. 

Exemplos:

- cópia de Arrays

   const arrayOriginal = [1, 2, 3];
   const arrayCopia = [...arrayOriginal]; // Cria uma cópia de arrayOriginal
   console.log(arrayCopia); // Output: [1, 2, 3]

- mesclagem de Arrays

   const array1 = [1, 2];
   const array2 = [3, 4];
   const arrayCombinado = [...array1, ...array2]; // Combina os dois arrays
   console.log(arrayCombinado); // Output: [1, 2, 3, 4]

- cópia e alteração de Objetos

   const objetoOriginal = { a: 1, b: 2 };
   const objetoCopia = {...objetoOriginal, c: 3 }; // Cria uma cópia e adiciona 'c'
   console.log(objetoCopia); // Output: { a: 1, b: 2, c: 3 }

- mescla de Objetos

   const objeto1 = { a: 1, b: 2 };
   const objeto2 = { b: 3, c: 4 };
   const objetoMesclado = { ...objeto1, ...objeto2 }; // Mescla os dois objetos
   console.log(objetoMesclado); // Output: { a: 1, b: 3, c: 4 } (b é sobrescrito)

- passando argumentos para Funções

   function soma(x, y, z) {
     return x + y + z;
   }
   const numeros = [1, 2, 3];
   const resultado = soma(...numeros); // Passa os elementos do array como argumentos
   console.log(resultado); // Output: 6

- usando com Set e Map

   const meuSet = new Set([1, 2, 3]);
   const arrayDoSet = [...meuSet]; // Cria um array com os elementos do Set
   console.log(arrayDoSet); // Output: [1, 2, 3]

   const meuMap = new Map([['a', 1], ['b', 2]]);
   const arrayDoMap = [...meuMap]; // Cria um array com pares chave-valor do Map
   console.log(arrayDoMap); // Output: [['a', 1], ['b', 2]]


[JavaScript: Operadores Rest e Spread](https://www.devmedia.com.br/javascript-operadores-rest-e-spread/41200?gad_source=1&gad_campaignid=22326280955&gclid=Cj0KCQjwqebEBhD9ARIsAFZMbfx79QZoJ2wcwzRNmW5b0Ga4JNkVFwprWju2PkQnrMbRDEAtnGQPXewaAr5wEALw_wcB)

## query parameters (Fastify)

Para acessar parâmetros de consulta (query params) em uma rota GET no Fastify, utilize request.query. O Fastify automaticamente parseia a string de consulta e a disponibiliza em request.query como um objeto.

Exemplo:

const fastify = require('fastify')({
  logger: true
})

fastify.get('/users', async (request, reply) => {
  // Acessando o parâmetro 'name' da query string
  const name = request.query.name;
  // Acessando o parâmetro 'age' da query string
  const age = request.query.age;

  reply.send({ message: `Olá, ${name}! Sua idade é ${age}.` });
});

// Inicie o servidor
const start = async () => {
  try {
    await fastify.listen({ port: 3000 })
  } catch (err) {
    fastify.log.error(err)
    process.exit(1)
  }
}Neon é um banco de dados PostgreSQL serverless que visa facilitar o desenvolvimento de aplicações escaláveis e confiáveis. Ele oferece recursos como armazenamento ilimitado, escalabilidade para zero e ramificação de bancos de dados, otimizados para ambientes de desenvolvimento e produção. A Neon separa o armazenamento da computação, permitindo que os desenvolvedores criem bancos de dados quase instantaneamente e escalem de forma eficiente
start()

[Routes](https://fastify.dev/docs/latest/Reference/Routes/)

## documentação automatica swagger (Fastify)

[Gerando Documentação de API Automática com Fastify, @fastify/swagger e Zod](https://dev.to/lucianogmoraesjr/gerando-documentacao-de-api-automatica-com-fastify-fastifyswagger-e-zod-4l0)

## utilizando Postgres (Neon)

Neon é um banco de dados PostgreSQL serverless que visa facilitar o desenvolvimento de aplicações escaláveis e confiáveis. Ele oferece recursos como armazenamento ilimitado, escalabilidade para zero e ramificação de bancos de dados, otimizados para ambientes de desenvolvimento e produção. A Neon separa o armazenamento da computação, permitindo que os desenvolvedores criem bancos de dados quase instantaneamente e escalem de forma eficiente

[neon](https://neon.com/)

## utilizando Postgres (Docker)
# diário de bordo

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

## [], {} e ()

[]  Array       Armazenar uma lista ordenada de valores

{}  Objeto      Armazenar pares chave-valor

()  Parênteses  Agrupar expressões, invocar funções

[Qual a diferença entre [] e {} em JavaScript (diferença entre array e objeto)](https://horadecodar.com.br/qual-a-diferenca-entre-e-em-javascript/)


## estrutura de dados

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


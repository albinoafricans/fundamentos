# diário de bordo

## configuração do package.json

No arquivo package.json, o campo "type" deve ser configurado como "module" para habilitar o suporte a ES Modules (ESM) e commonjs para utilizar o sistema de módulos tradicional do Node.js. Se o campo "type" não estiver presente ou estiver configurado como "commonjs", o Node.js interpretará os arquivos .js como módulos CommonJS. 
Explicação:

    "type": "module":
    Ao definir "type" como "module", você está indicando ao Node.js que todos os arquivos .js no seu projeto, a menos que tenham a extensão .cjs, devem ser tratados como módulos ES (ECMAScript Modules). Isso permite que você use a sintaxe de importação e exportação moderna do JavaScript em seus arquivos. 

    "type": "commonjs" ou ausência do campo:
    Se o campo "type" for definido como "commonjs" ou se ele não estiver presente no package.json, o Node.js tratará todos os arquivos .js como módulos CommonJS. Isso significa que você precisará usar a sintaxe require e module.exports para importar e exportar módulos. 
    rquivos. 


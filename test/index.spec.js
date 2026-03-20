const named = require('../src/index');

console.log(named.kebabCase('ymaNamedGood')); // yma-named-good
console.log(named.camelCase('yma-named-good')); // ymaNamedGood
console.log(named.pascalCase('yma-named-good')); // YmaNamedGood
console.log(named.capitalize('yma-named-good')); // Yma-named-good
console.log(named.snakeCase('ymaNamedGood')); // yma_named_good
console.log(named.macroCase('ymaNamedGood')); // YMA_NAMED_GOOD

// main.js
const greet = require('./greet.js');
console.log(greet('Алексей'));

const fs = require('fs');
fs.writeFileSync('note.txt', 'Моя первая запись');
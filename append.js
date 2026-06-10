const fs = require('fs');
fs.appendFileSync('data.txt', '\nThis line is appended.');
console.log('Data appended successfully');
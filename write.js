const fs = require('fs');
fs.writeFileSync('data.txt', 'This is new content.');
console.log('Data written successfully');
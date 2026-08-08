const fs = require('fs');

const dataStr = fs.readFileSync('constants/matrixData.ts', 'utf8');
console.log(dataStr.substring(0, 500));

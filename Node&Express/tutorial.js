const {readFileSync , writeFileSync} = require('fs');
const second = readFileSync('/Users/satyamrout/Desktop/NodeJS/second.txt', 'utf-8');
console.log(second);
const third = readFileSync('/Users/satyamrout/Desktop/NodeJS/third.txt' , 'utf-8');
const write = writeFileSync('/NodeJS/result-fs.txt' , 
    `Here is the result :  ${third.txt}
    {flag:"a"}`
);
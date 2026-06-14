// const {writeFileSync} = require('fs');
//  for(let i =0;i<1000;i++){
//     writeFileSync('/Users/satyamrout/Desktop/NodeJS/first.txt' , `hello world ${i}\n`,{flag:a})
// }


const {createReadStream} = require('fs');
const stream = createReadStream('first.txt')
stream.on('data' , (result) => {
   console.log(result)
 })
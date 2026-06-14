const http = require('http')
const server = http.createServer((req,res)=>{
    if(req.url ==='/'){
        res.write('Welcome to our web page');
        return res.end();
    }
    if(req.url ==='/about'){
        res.write('Welcome to our web page')
        return res.end();
    }
    res.write(
        '<h1>Server is not responding</h1>'
    )
    res.end();
})
server.listen(5000);


const event = require('events');
const customEmiiter = new event();
customEmiiter.on('response' , ()=>{
    console.log("The button has been clicked") //Here there could be any logic rather than just getting the response
})
customEmiiter.emit(response); //Kuch event managemnet mai event schedule hua toh mhum isko usme as a parameter pass krdete hai 
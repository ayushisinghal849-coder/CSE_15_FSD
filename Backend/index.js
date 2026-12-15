// console.log("hello world");
// console.log("3 + 6= " + (3 + 6));
// console.log("this is a simple javascript program");
// console.log("Goodbye!");
// console.error("This is an error message. ");
// console.warn("This is a warning message. ");
// console.info("This is an informational message. ");
// console.debug("This is a debug message. ");
// console.log(process.platform);
// console.log(global.Lnumber);
// global.Lnumber = "51";
// console.log(global.Lnumber);
// process.on('exit', function(){
//     console.log('good')
// }
// )
// const{EventEmitter} = require('events');
// const eventEmitter = new EventEmitter();
// eventEmitter.on('lunch' , () =>{
//     console.log('welcome');
// });
// eventEmitter.emit('lunch');
// const shyam= require("./xyz.js");
// console.log("hello",shyam);

const os=require("os");
console.log("Free Memory :",os.freemem());
console.log("Total Memory:",os.totalmem());
console.log("Platform:",os.platform());
console.log("Architecture :", os.arch());
console.log("CPU Info :", os.cpus());
console.log("Home Directory:", os.homedir());
console.log("Hostname:",os.hostname());

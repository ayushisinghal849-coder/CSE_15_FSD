console.log("1. Start");

setTimeout(() => {
  console.log("2. setTimeout");
}, 0);

setImmediate(() => {
  console.log("3. Immediate");
});
process.nextTick(() =>{
  console.log("4. nextTick");
});
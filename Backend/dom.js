const EventEmitter = require('events');
const myEmitter = new EventEmitter();

myEmitter.on("click", () => {
    console.log("Button clicked!");
});
// Trigger the event
myEmitter.emit("click");
// const { add, subtract } = require("./maths");

// console.log("Addition:", add(10, 5));
// console.log("Subtraction:", subtract(10, 5));

// using node.js's built-in http module,create an http server that runs on port 3000 and returns a json response for every request containing id:1 and name:"laptop" const http = require('http');

const http = require("http");
const server = http.createServer((req, res) => {
  res.writeHead(200, {
    'Content-Type': 'application/json'
  });

  res.end(JSON.stringify({
    id: 1,
    name: 'John'
  }));
});

server.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
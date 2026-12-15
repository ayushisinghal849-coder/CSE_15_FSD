// const http = require("http");

// const server= http.createServer((req, res) => {
//     res.write("Hello, welcome to Node.js");
//     res.end();
// });

// server.listen(3000, () => {
//     console.log("Server is running on port 3000");
// });

// const http= require("http");

// const server =http.createServer((req,res) => {

//     console.log(req.method);
//     res.end("Request received");
// });
// server.listen(3000)

const http = require("http");

const server = http.createServer((req, res) => {

    if (req.url == "/") {
        res.write("Welcome Home");
        res.end();
    }

    else if (req.url == "/about") {
        res.write("About Page");
        res.end();
    }

    else {
        res.write("Page Not Found");
        res.end();
    }

});

server.listen(8000);

console.log("Server started on port 8000");
  
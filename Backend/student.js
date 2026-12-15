const fs=require("fs");

//create
fs.writeFileSync("student.txt","Hello students");

//read
console.log(fs.readFileSync("student.txt","utf-8"));
console.log(data);

//update
fs.appendFileSync
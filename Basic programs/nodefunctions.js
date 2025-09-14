let prompt = require("prompt-sync")();

console.log("console log is window function");

process.stdout.write("this is node function ");
process.stdout.write("this  node method print value in same line");
const a = prompt("Enter your age:");
console.log(a);

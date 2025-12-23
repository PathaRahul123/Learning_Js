const readline = require("readline");
const r1 = readline.createInterface({
    input: process.stdin,
    output : process.stdout
});
r1.question("enter the number ", (input) => {
    if (input % 2 == 0) {
        console.log("it is even");
    }
    else {
        console.log("it is odd");
    }
    r1.close;
});
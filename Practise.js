// let n =101;
// if(n%2==0)
// {
//     console.log("it is a even number");
// }
// else{
//     console.log("it is a odd number");
// }
// const readline = require("readline");

// const r1 = readline.createInterface({
//     input : process.stdin,
//     output : process.stdout
// });

// r1.question("enter something : ",(input) =>
// {
//     console.log("you entered ",input);
//      r1.close(); 
// });

// const readline = require("readline");

// const r1 = readline.createInterface({
//     input : process.stdin,
//     output : process.stdout
// });

// r1.question("enter something : ", (input) =>
// {
//     console.log("you entered ",input);
//     r1.close();
// });

const readline = require("readline");
const r1 = readline.createInterface({
    input : process.stdin,
    output :process.stdout
});
r1.question("enter the message what ever you want ",(input) =>
{
    console.log("you entered ",input);
    r1.close();
    
});
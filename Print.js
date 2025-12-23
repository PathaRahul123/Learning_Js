const readline =require("readline");
const r1 = readline.createInterface({
    input : process.stdin,
    output : process.stdout
});
r1.question("enter  what ever you wnat ",(input)=>
{
    console.log("you entered",input);
    r1.close();
    
});
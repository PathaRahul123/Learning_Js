const readline = require("readline");
const r1 =readline.createInterface({
    input : process.stdin,
    output : process.stdout
});
r1.question("enter the message ",(input)=>{
    console.log("this is what you enterd : ",input);
    r1.close();
})
const readline =require("readline");
const r1 = readline.createInterface({
    input : process.stdin,
    output : process.stdout
});
r1.question("enter the number : ", (input) =>
    {
        input = Number(input);
        if(input > 0)
        {
            console.log("it is a positive number");
        }
        if(input ==0)
        {
            console.log(" it is evqal to zero");
            
        }
        if(input < 0)
        {
            console.log(" it is  a negative number");
        }
        r1.close;
});
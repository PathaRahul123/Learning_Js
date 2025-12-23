// let a =20;
// let b = 10;
// console.log(a +b);
// console.log("welcome");


// function greet(){
//     return"hello";
// }
// result =greet()
// console.log(result);


// function test()
// {
//     var x =10;
// }
//  redeclaration
// var y =10;
// var y =20;

// reintialiastion
// var z =30;
// z =40;

// hoisting
// console.log(xy);
// var xy =5;

// problems
// for(var i =0;i<5;i++)
// {
//     console.log(i);
// }

// test();
// console.log(x);

// console.log(typeof"hello");
// console.log(typeof 1);
// console.log(typeof true);
// console.log(typeof null);
// console.log("5"+2);
// console.log("5"-2);

// 


// toboolean()
// console.log(Boolean(1));
// console.log(Boolean(0));
// console.log(Boolean("hi"));
// console.log(Boolean(""));
// console.log(Boolean(" "));


// if statememt

// let num =7
// if(num%2===0)
// {
//     console.log("even");
// }
// else{
//     console.log("odd");
// }

// let a =10;b =20;
// console.log(a>b?a:b);

// let a =10;
// let b =20;
// a=a+b;
// b =a-b;
// a=a-b;
// console.log(a,b);

// 

// let a =0;b =1;sum =0;n=10;
// for(let i =1;i<=n;i++)
// {
//     console.log(sum+" ");
//     a=b;
//     b=sum;
//     sum = a+b

// }

//control flow
// let a =10;
// let b =20;
// console.log(a+b);
// 


// looping statements
// for
// while 
// do while

//jump/control statements
//break continue

// const readlines =require("readline");
// const r1 =readlines.createInterface()

// const person ={
//     name:"rahul",
//     city:"hyd",
// }


// class student
// {
//     constructor(name,role)
//     {
//         this.name =name;
//         this.role=role;
//     }
// }

// const s1 =new student("rahul","trainee");
// console.log(s1.name);

// let person ={
//     name :"rahul",
//     age :22,
//     greet : function()
//     {
//         console.log("helo, "+ this.name);

//     }
// };
// person.greet();

// class Bankaccount {
//     constructor(name, balance) {
//         this.name = name;
//         this.balance = balance;
//     }

//     deposit(amount) {
//         this.balance += amount;
//     }

//     getbalance() {
//         return this.balance;
//     }
// }

// const acc = new Bankaccount("Rahul", 12000);
// acc.deposit(2000);
// console.log(acc.getbalance());

// class calculation{
//     add(a,b)
//     {
//         return a+b;
//     }
//     sub(a,b)
//     {
//         return a-b;
//     }
// }

// const c1 = new calculation();
// let Operater =prompt("enter + or - :");
// if(Operater ==="+")
// {
//     console.log(c1.add(1,2));
// }
// if(Operater ==="-")
// {
//     console.log(c1.sub(1,2));
// }

let fruits =["apple","banana","chikoo"]
fruits.push("drumstick");
fruits.pop();
fruits.unshift("kiwi");
fruits.shift();
console.log(fruits.length);

let num =[10,20,30];
for(let i =0;i<num.length;i++)
{
console.log(num[i]);
}
fruits.forEach(fruits=>console.log(fruits));

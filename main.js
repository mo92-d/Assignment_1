//===============================
//          Assignment1
//===============================
//Q_1

// let sum = Number("123") + 7;
// console.log(sum);

//===============================
//Q_2

// let value = 0;
// if (value == 0 || value == NaN || value == null || value == "" || value == undefined || value == false) {
//     console.log("Invalid");
// } else {
//     console.log("valid");
// }

//===============================
//Q_3

// for (let i = 0; i < 11; i++){
//     if (i%2==0) {
//         continue;
//     }
//     else{
//         console.log(i);
//     }
// }

//===============================
//Q_4

// let data = [1, 2, 3, 4, 5];
// let result = data.filter((ele)=>{
//     return ele%2==0
// })

// console.log({result});

//===============================
//Q_5

// let arr1 = [1,2,3];
// let arr2 = [4,5,6];
// let merge = [...arr1,...arr2]
// console.log({merge}); 

//===============================
//Q_6

// function getDay(num) {
//   switch (num) {
//     case 1:
//       return "Sunday";
//     case 2:
//       return "Monday";
//     case 3:
//       return "Tuesday";
//     case 4:
//       return "Wednesday";
//     case 5:
//       return "Thursday";
//     case 6:
//       return "Friday";
//     case 7:
//       return "Saturday";
//     default:
//       return "Invalid number";
//   }
// }
// console.log(getDay(1)); 
// console.log(getDay(7)); 

//===============================
//Q_7

//  let arr = ["a", "ab", "abc"];
// let lengths = arr.map(str => str.length);
// console.log(lengths)

//===============================
//Q_8

// let number = 15;
// if (number % 3 != 1 && number % 5 != 1) {
//     console.log("Divisible by both");
// } else {
//     console.log("not Divisible by both");
// }

//===============================
//Q_9

// function Square(num) {
//     return (num * num);
// }
// let x = Square(4);
// console.log(x);

//===============================
// Q_10

// function formatPerson(person) {
//     const { name, age } = person;
//     return `${name} is ${age} years old`;
// }
// const person = { name: "mohamed", age: 23 };
// console.log(formatPerson(person));

//===============================
// Q_11

// function sumNumbers(...numbers) {
//  let sum = 0;
//   for (let num of numbers) {
//     sum += num;
//   }
//   return sum;
// }
// console.log(sumNumbers(1,2,3,4,5));

//===============================
// Q_12

// function promise() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve("Success");
//     }, 3000); 
//   });
// }
// promise().then((message) => {
//     console.log({message})
// });

//===============================
// Q_13

// function maxNum(arr){
//     let maxNumber=[0];
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i]> maxNumber) {
//             maxNumber=arr[i]
//         }
//     }
//     return maxNumber
// }
// console.log(maxNum([1,25,33,34,65,17]));

//===============================
// Q_14

// function getObjectKeys(obj){
//     return Object.keys(obj);
// }
// const person={name:"mohamed",age:23};
// console.log(getObjectKeys(person));

//===============================
// Q_15

// function splitWords(str){
//     return str.split(' ');
// }
// console.log(splitWords("The quick brown fox"));

//===============================
// Part 2: Essay Questions
//===============================
// Q_16

// forEach =>>>

// works only on arrays 
// cannot use break or continue
// does not work well with await
// Use forEach => when you want to perform an operation on every element
//  of an array without stopping

// for of =>>>

// works on any iterable, such as arrays, strings, Maps, and Sets
// can use break and continue
// works perfectly with await

//Use for...of =>  when you need break/continue, work with async/await 
// or iterate over any iterable, not just arrays

//===============================
// Q_17

//Hoisting => declarations are lifted to the top of the scope

//console.log(a); 
//var a = 5;


// Temporal Dead Zone => the temporary zone before let or const is initialized, 
// where accessing the variable causes an error

// console.log(b);
// let b = 10;

// console.log(c); 
// const c = 20;

//===============================
// Q_18

// (==) => compares values only, with type coercion

// (===) => compares both value and type, safer to use


//===============================
// Q_19

// try-catch => 
// prevents the program from crashing when errors occur

// It is very important in async operations so you
//  can handle and manage errors properly

//===============================
// Q_20

//Type Conversion => explicit conversion
//  using functions like Number(), String()

// Number("123"); 
// String(456); 
// Number(true);  
// Number(false); 


//Type Coercion => implicit conversion done automatically by JavaScript.

// "5" - 2; 
// "5" + 2; 
// true + 1; 
// false + "hello"; 
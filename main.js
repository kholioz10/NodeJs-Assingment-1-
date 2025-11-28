// Assignment 1
// Part 1 : coding Questions

//#region Q1
// let x= "";
// x=123;
// y= x+7;
// console.log(y);
//OR
// console.log(Number("123") + 7);
//#endregion

//#region Q2
// function checkFalsy(value) {
//     if (!value) {
//         return "Invalid";
//     }
//     return value;
// }
// console.log(checkFalsy(0));
//#endregion

//#region Q3

// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// let output = "";
// for (let i = 0; i <= 10; i++) {
//   if (i % 2 == 0) {
//     continue;
//   }
//   output += i + ", ";
// }
// output = output.slice(0, -2);
// console.log(output);

//#endregion

//#region Q4

// const arr = [1, 2, 3, 4, 5];

// const evenArr = arr.filter((value, index, arr) => {

//   return (value.evenArr=value%2==0);
// });
// console.log(evenArr);

//#endregion

//#region Q5

// const arr1=[1,2,3];
// const arr2=[4,5,6];

// const mergeArr= [...arr1 ,...arr2];
// console.log(mergeArr);

//#endregion

//#region Q6
// const daysOfWeek = 2;

// switch (daysOfWeek) {
//     case 1:
//         console.log("Sunday");

//         break;
//     case 2:
//         console.log("Monday");

//         break;
//     case 3:
//         console.log("Tuesday");

//         break;
//     case 4:
//         console.log("Wednesday");

//         break;
//     case 5:
//         console.log("Thursday");

//         break;
//     case 6:
//         console.log("Friday");

//         break;
//     case 7:
//         console.log("Saturday");

//         break;

//     default:
//         console.log("Invalid Entry");

//         break;
// }
//#endregion

//#region Q7

// const arr = ["a", "ab", "abc"];

// const mapResult = arr.map((value, index, arr) => {
// return index + 1;
// });
// console.log(mapResult);

//#endregion

//#region Q8

// function divisible(x) {
//     if (x%3==0 && x%5==0) {
//         console.log("Divisible by both");

//     }
//     else{
//         console.log("Not divisble");

//     }
// }
// divisible(15);

//#endregion

//#region Q9
// function sqr(x) {
//     console.log(x*x);

// }
// sqr(5);
//#endregion

//#region Q10
// function obj(x, y) {
//   const person = {
//     name: "x",
//     age: y,
//   };
//   return "'" + x + " is " + y + " years old." + "'";
// }
// console.log(obj("John", 25));
//#endregion

//#region Q11
// function sum(...numbers) {
//   let total = 0;
//   for (let num of numbers) {
//     total += num;
//   }
//   return total;
// }

// console.log(sum(1, 2, 3, 4, 5));
//#endregion

//#region Q12
// function timer() {
//   return new Promise((resolve, reject) => {
//     setTimeout(()=>{
//         resolve("Success");
//     })
//   },3000);
// }
// timer().then((value)=>{
//     console.log(value);

// });

//#endregion

//#region Q13
// function findLargest(arr) {
//     let max = arr[0];
//     for (let i = 1; i < arr.length; i++) {
//         if (arr[i] > max) {
//             max = arr[i];
//         }
//     }
//     return max;
// }

// console.log(findLargest([1, 3, 7, 2, 4])); 
//#endregion

//#region Q14
// const objKeys = (obj) => Object.keys(obj);

// console.log(objKeys({
//     name: "John",
//     age: 30
// }));

//#endregion

//#region Q15
// function splitToArr(str) {
//     return str.split(" " );
// }
// console.log(splitToArr("The quick brown fox"));
//#endregion

// Part 2 : Essay

//#region Q1
// Q1: for each is used for arrays and it do not break the loop until it finish so it processes all items then execute. While for..of is used for loops and iterations, can break or continue at any point, can use async/await, faster performance.
//#endregion

//#region Q2

//  hoisting is declaring variables at the start of the scope even it is not the declared at first, it occurs during compilation phase.
//  VAR - hoisted  with 'undefined'
// console.log(x); // undefined
// var x = 5; 

// Temporal Dead Zone is the Time between entering scope and variable declaration, variable exists but cannot be accessed.

// TDZ for 'a' starts here


// console.log(a); 


// let a = 10;     // TDZ ends here

//#endregion

//#region Q3
// == compares values or check the values equality.
// === strict comparison that checks for the type and value of entery.

// == (with type coercion)
// 5 == "5"          // true (string→number)
// 0 == false        // true (boolean→number)
// "" == false       // true (both→number)
// null == undefined // true (special case)

//  === (no type coercion)
// 5 === "5"         // false (different types)
// 0 === false       // false (different types)
// "" === false      // false (different types)
// null === undefined // false (different types)

//#endregion

//#region Q4

// try is used to excute the code that can throw error or fail, then Catch is used when there is an error in try scope and there should be another solution in the Catch scope.At the end, there will always be a result for this code.

// Regular try-catch doesn't work with callbacks/promises
// Async/await makes try-catch work with async code
// Always handle async errors to prevent crashes
// Uncaught async errors can crash Node.js applications

//#endregion

//#region Q5

// Conversion type is explicit (predictible) in which the developer can convert the type of variable. while Coercion is Implicit (unpredictible) in which JavaScript auto converts the variable type.

//conversion example

// String to Number
// Number("123")        // 123
// parseInt("123")      // 123
// +"123"               // 123

// Number to String
// String(123)          // "123"
// (123).toString()     // "123"

// Boolean conversion
// Boolean(1)           // true
// Boolean(0)           // false
// Boolean("")          // false

// Using constructors
// String(123)          // "123" (explicit)

// Coercion example

// String coercion
// "5" + 2              // "52" (number→string)
// "5" - 2              // 3 (string→number)

// Boolean coercion
// if ("hello")         // true (string→boolean)
// if (0)               // false (number→boolean)

// Loose equality
// "5" == 5             // true (string→number)
// 0 == false           // true (boolean→number)

// Mathematical operations
// "10" * "2"           // 20 (strings→numbers)
// "10" / "2"           // 5 (strings→numbers)

//#endregion

// Assingment 1 finished
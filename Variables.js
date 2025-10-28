alert("Hello from Sheryians!");
alert("If HTML is skeleton, CSS is clothes , Js is a Design sense");
console.log("Connected!");
// 1. Declare your name using all three: var a = “Harsh”; let b = “Sheryians”; const c
//     = “School”
let a = "Ritik";
let b = "Sheryians";
let c = "School";

console.log(a + " " + b + " " + c);

// 2. Try reassigning them: a = “Updated”; b = “Updated”; c = “Updated”
a = "Updated";
b = "Updated";
c = "Updated";

console.log(a + " " + b + " " + c);

// 3. Create a variable inside curly braces using let and log it outside.

// {
//     let city = "New Delhi";

// }
// console.log(city); // showing error because it is a block scope element


// 5. Write 3 examples where const is useful (like PI, baseURL, etc.)

const brandname = "New App";
const username = "ritik@124";
const addharcard = "480989089083948";


// 3. Logging and Interaction(console, alert, prompt);
// . Log name, age, and city using console.log, console.info, console.warn.

let Myname = "Ritik";
let age = 24;
let cities = "New Delhi";

console.log(Myname);
console.info(age);
console.warn(cities);

// Use prompt to take user’s name → alert a welcome message.;

let askUsername = prompt("Enter your Name");

// 3. Log typeof of user’s input.
console.log(typeof (askUsername));
alert(`Welcome ${askUsername}. How are you!`);

// 4. Try: let age = prompt(“Enter age:”); console.log(age + 5); observe what
// happens.

let useAge = prompt("Enter your Age:");
console.log(Number(useAge) + 5);

// Working with Strings
// 1. let msg = “I love Sheryians”;

let msg = "I love Sheryians";
console.log(msg.slice(2, 6));
// . Try msg.split(” “) and count words.
console.log(msg.split(" "));
// 4. Try msg.replace(“love”, “study at”).
console.log(msg.replace("love", "study at"));
// 5. Template string example: let name = “Harsh”; console.log(Hey ${name},
// welcome to JS!)
let myNames = "Ritik";
console.log(`Hey ${myNames}`);

// 6. Check if msg.includes(“love”)
console.log(msg.includes("love"));

// Comments
// single line
/*
multiple
line
comments
*/
// Hide one console.log using comment and check output.
// console.log("hidden message")

// 4. Try: let y = (5 + 10) * 2; console.log(y)

let ys = (5 + 10) * 2;

console.log(ys);

// 5. Write one line explaining the difference between both.
//  expression are produce a value
// statement preforms a action.


// Data Types
// 1. let age = 25; let name = “Harsh”; let isStudent = true; let skills = [“JS”,
// “HTML”]; let user = { city: “Bhopal” }; let x = null; let y; let z = Symbol(“id”)
let ages = 25;
let name = "Harsh";
let isStudent = true;
let skills = ["JS", "HTML"];
let user = { city: "Bhopal" };
let x = null;
let y;
let z = Symbol("id");

// 2. Log typeof each variable.;
console.log(typeof (ages));
console.log(typeof (name));
console.log(typeof (isStudent));
console.log(typeof (skills));
console.log(typeof (user));
console.log(typeof (x));
console.log(typeof (y));
console.log(typeof (z));
// 3. Change one value and recheck typeof.
let userAge = String(ages);
console.log(typeof (userAge));

// 9. Special Values

// 1. Log 1 / 0, 0 / 0, Number(“abc”), undefined + 1;
console.log(1 / 0); //infinity
console.log(0 / 0); //NaN not a number
console.log(Number("abc")); //NaN not a number
console.log(undefined + 1);//NaN not a number

// Primitive vs Reference
// 1. let x = 5; let y = x; y = 10; console.log(x, y)
let xyz = 5;
let yz = xyz;
console.log(xyz, yz);

// 2. let obj1 = { name: “Harsh” }; let obj2 = obj1; obj2.name = “Sheryians”;
// console.log(obj1.name);
let obj1 = { name: "Ritik" };
let obj2 = obj1;
obj2.name = "Sheryians";
console.log(obj1.name);
// . Observe which one changes together. -> object 1 will change permanently
"use strict";
//!TypeScript Data Types
//?Data types tell TypeScript what kind of value a variable can store.
Object.defineProperty(exports, "__esModule", { value: true });
//! 1.String :- store text
let userName = "Md Ashif";
let password = "Admin@123";
// userName=123;//  we cant assign
console.log(userName);
console.log(password);
if (userName === "Md Ashif" && password === "Admin@123") {
    console.log("Login successful");
}
else {
    console.log("Invalid username or password");
}
//! 2.Number
let a = 10;
let b = 22.22;
const sum = (num1, num2) => {
    return num1 + num2;
};
console.log(sum(a, b));
//! 3.Boolean
function checkPrime() {
    let a = 7;
    let flag = true;
    for (let i = 2; i <= a / 2; i++) {
        if (a % i === 0) {
            flag = false;
            return;
        }
    }
    if (flag) {
        console.log("Given number is prime." + a);
    }
    else {
        console.log("Given number is prime." + a);
    }
}
checkPrime();
//! 4.Undefine
//?Example 1
function test() {
    console.log("Hello");
}
let result = test();
console.log(result);
//?Example 2
let student;
console.log(student);
student = "Md Ashif";
console.log(student);
//! 5.Null
let data = null;
console.log(data);
//! 6.any
//?any means "this value can be anything."
//?TypeScript basically stops checking the type.
let value = "Hello";
console.log(value);
value = 100;
console.log(value);
value = true;
console.log(value);
//! 7.unknown value
//?But unlike any, TypeScript does not allow you to use the value directly until you check its type.
let value2 = "Hello";
if (typeof value2 === "string") {
    console.log(value2.toUpperCase());
}
//! 8.BigInt
//?bigint is a data type used to store very large whole numbers that are bigger than the limit of the normal number type.
let aBig = 123456789012345678901234567890n;
console.log(aBig);

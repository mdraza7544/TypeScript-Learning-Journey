"use strict";
//! Objects 
//? An object is used to store related data as key–value pairs.
Object.defineProperty(exports, "__esModule", { value: true });
//! Creating object
let student = {
    studentName: "Ashif",
    roll: 123,
    active: true,
    address: {
        city: "Bokaro",
        country: "India"
    }
};
console.log(student);
console.log(student.studentName);
console.log(student.address.city);
student.address.city = "Bokaro";
console.log(student.address.city);
//explicitly define the types
let student2 = {
    studentname: "Ashif",
    roll: 123,
    active: true,
    add: {
        city: "Bokaro",
        country: "India"
    }
};
console.log(student2);
const studentK = {
    name: "Kalappa",
    age: 25,
    isStudent: true
};
console.log(studentK);
const studentR = {
    name: "Rahul",
    age: 22,
    isStudent: false
};
console.log(studentR);

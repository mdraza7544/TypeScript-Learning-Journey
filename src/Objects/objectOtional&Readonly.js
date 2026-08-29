"use strict";
//! Optional property(?)
//? In TypeScript, an optional property is a property that may or may not be present in an object.
//? We use ? after the property name.
Object.defineProperty(exports, "__esModule", { value: true });
let employe = {
    empName: "abc",
    id: 123,
};
console.log(employe);
//! nested
let employe1 = {
    empName: "ASDF",
    id: 123,
    email: "asdf@gmail.com",
    add: {
        city: "Bokaro"
    }
};
console.log(employe1);
let student1 = {
    studentName: "ASDF",
    studentId: 123,
    studentAge: 26,
    add: {
        country: "India"
    }
};
console.log(student1);
const user = {
    id: 101,
    name: "ASDF"
};
user.name = "Rahul"; // Allowed
// user.id = 102;  Error

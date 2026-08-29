"use strict";
//todo Generics
//? Generics allow you to write reusable code that can work with different data types while still maintaining type safety.
Object.defineProperty(exports, "__esModule", { value: true });
function getValue(value) {
    return value;
}
console.log(getValue("Hello"));
console.log(getValue(100));
console.log(getValue(true));
//! Another example
function printValues(value1, value2) {
    console.log("Value 1:", value1);
    console.log("Value 2:", value2);
}
printValues("Ashif", 123);
//! Real world Ex
function createEmployee(name, employeeId, active) {
    console.log("Name:", name);
    console.log("Employee ID:", employeeId);
    console.log("Active:", active);
}
createEmployee("Ashif", 101, true);

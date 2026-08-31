//todo Generics
//? Generics allow you to write reusable code that can work with different data types while still maintaining type safety.

function getValue<T>(value: T): T {
  return value;
}

console.log(getValue<string>("Hello"));
console.log(getValue<number>(100));
console.log(getValue<boolean>(true));

//! Another example
function printValues<T, U>(value1: T, value2: U): void {
  console.log("Value 1:", value1);
  console.log("Value 2:", value2);
}
 
printValues<string, number>("Ashif", 123);

//! Real world Ex
function createEmployee<T, U, V>(name: T, employeeId: U, active: V): void {
  console.log("Name:", name);
  console.log("Employee ID:", employeeId);
  console.log("Active:", active);
}

createEmployee<string, number, boolean>("Ashif", 101, true);

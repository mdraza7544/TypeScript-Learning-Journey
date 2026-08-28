// !JavaScript / TypeScript/Or any Programing Language Functions
//?A function is a reusable block of code that performs a specific task.

//! 1.Function declaration

function helloUser(empName: string): void {
  console.log("Hello " + empName);
}
helloUser("Raja");

//! 2.Function Expression

const add = function (a: number, b: number): number {
  return a + b;
};
console.log("Sum of both numbers are :- " + add(10, 10));

//! 3.Arrow Function
const sub = (a: number, b: number): number => {
  return a - b;
};

// todo :- const sub = (a:number,b:number):number=> a-b; //short form to write this
console.log("Subtraction of both numbers are :- " + sub(20, 10));

//! 4. Anonymous Function
//?A function without a name.
setTimeout(function (): void {
  console.log("Anonymous Function");
}, 1000);



//!5. IIFE
//? IIFE = Immediately Invoked Function Expression
//? It runs immediately after being created.

(function (): void {
  let a: number = 10;
  if (a % 2 === 0) { 
    console.log("Even");
  } else {
    console.log("Not Even");
  }
})();

//todo : Or IIFE Arrow function
((a: number): void => {
  if (a % 2 === 0) {
    console.log("Even");
  } else {
    console.log("Odd");
  }
})(10);



//!constructor Function
class Student {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}

const student1 = new Student("Md Ashif", 26);
console.log(student1);



//! Callback Function
function greet(name: string, callback: () => void): void {
  console.log("Hello " + name);
  callback();
}
function sayBye(): void {
  console.log("Goodbye!");
}
greet("Md Ashif", sayBye);



//! Higher Order Function
function calculate(
  a: number,
  b: number,
  operation: (x: number, y: number) => number,
): number {
  return operation(a, b);
}

const add11 = (x: number, y: number): number => x + y;
console.log(calculate(10, 20, add11));

//todo : Or

function multiplyBy(x: number): (y: number) => number {
  return function (y: number): number {
    return x * y;
  };
}

const multiplyBy2 = multiplyBy(2);
console.log(multiplyBy2(10));


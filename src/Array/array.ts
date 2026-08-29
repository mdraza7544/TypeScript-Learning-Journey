//! Array
//? an array stores multiple values in a single variable. TypeScript lets you specify the type of values stored in the array.

//! 1. Array Declaration and define
//! Type 1
let numbers:number[]=[1,2,3,4,5,6]
console.log(numbers);

//! Type 2
const status: boolean[] = Array.of(true, false, true);
console.log(status);

//! Type 3
const names: string[] = new Array ("Kalappa", "Rahul", "Ravi");
console.log(names);

//! For Each method

let num:number[]=[1,2,3,4,5,6];
num.forEach((element:number):void => {
    console.log(element); 
});

//! map method :- map() creates a new array by transforming every element.
const num1:number[] = num.map((element:number):number=>{
    return element*element;
})
console.log(num1);


//! filter method :- filter() creates a new array containing only elements that match a condition.
let num2: number[] = num1.filter((element: number): boolean => {
    return element % 2 == 0;
});


//! reduce() Method :- reduce() reduces an array to one final value.

let sum:number = num.reduce((sum:number,element:number):number=>{
    return sum+=element;
})



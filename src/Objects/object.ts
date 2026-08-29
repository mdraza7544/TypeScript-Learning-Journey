//! Objects 
//? An object is used to store related data as key–value pairs.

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

student.address.city="Bokaro"
console.log(student.address.city);


//explicitly define the types
let student2:{
    studentname:string;
    roll:number;
    active:boolean;
    add:{
        city:string,
        country:string
    };
}={
    studentname:"Ashif",
    roll:123,
    active:true,
    add:{
        city:"Bokaro",
        country:"India"
    }
}

console.log(student2);


//! Interface for Objects
//? Interfaces are the most common way to define reusable object structures.

interface Student5 {
    name: string;
    age: number;
    isStudent: boolean;
}

const studentK: Student5 = {
    name: "Kalappa",
    age: 25,
    isStudent: true
};
console.log(studentK);

const studentR: Student5 = {
    name: "Rahul",
    age: 22,
    isStudent: false
};
console.log(studentR);
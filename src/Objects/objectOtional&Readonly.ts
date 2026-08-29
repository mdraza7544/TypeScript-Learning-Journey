//! Optional property(?)
//? In TypeScript, an optional property is a property that may or may not be present in an object.
//? We use ? after the property name.

let employe:{
    empName:string;
    id:number;
    email?:string;
}={
    empName: "abc",
    id:123,
};

console.log(employe);

//! nested
let employe1: {
    empName: string;
    id: number;
    email: string;
    add?: {
        city?: string;
        country?: string;
    };
} = {
    empName: "ASDF",
    id: 123,
    email: "asdf@gmail.com",
    add: {
        city: "Bokaro"
    }
};

console.log(employe1);



//! using interface

interface student{
    studentName:string;
    studentId:number;
    studentAge:number;
    add?:{
        city?:string;
        country?:string
    }
}

let student1:student={
    studentName:"ASDF",
    studentId:123,
    studentAge:26,
    add:{
        country:"India"
    }
}

console.log(student1);





// todo =============================================================================================
//!Readonly Properties
//? A readonly property cannot be changed.

interface User {
    readonly id: number;
    name: string;
}

const user: User = {
    id: 101,
    name: "ASDF"
};

user.name = "Rahul"; // Allowed

// user.id = 102;  Error
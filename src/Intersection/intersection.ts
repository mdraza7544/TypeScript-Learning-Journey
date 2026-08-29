//todo Intersection Type (&)
//? An intersection type combines multiple types into one type.

type Person = {
  name: string;
  age: number;
};

type Employee = {
  employeeId: number;
  company: string;
};

type EmployeePerson = Person & Employee;

const employee: EmployeePerson = {
  name: "Kalappa",
  age: 25,
  employeeId: 101,
  company: "ABC Company",
};

console.log(employee);

//! Another example with interface
interface User {
  nameUSer: string;
}

interface Admin {
  permissions: string[];
}

type AdminUser = User & Admin;

const admin: AdminUser = {
  nameUSer: "ashif",
  permissions: ["read", "write", "delete"],
};

console.log(admin);


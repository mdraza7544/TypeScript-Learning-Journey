//todo Enum
//? An enum (enumeration) is used to define a set of named constant values.
//? It is useful when a variable should contain one value from a fixed set of options.

//! Example
enum Day {
  Monday,
  Tuesday,
  Wednesday,
  Thursday,
  Friday,
  Saturday,
  Sunday,
}

let today: Day = Day.Monday;
console.log(today);

//! custom value
enum Role {
  Admin = "ADMIN",
  User = "USER",
  Guest = "GUEST",
}

const userRole: Role = Role.Admin;
console.log(userRole);

//! real world examle
enum UserRole {
  Admin = "admin",
  Manager = "manager",
  Employee = "employee",
}

interface User {
  name: string;
  role: UserRole;
}

const user: User = {
  name: "Ashif",
  role: UserRole.Admin,
};

console.log(user);

//! enum with function

enum PaymentStatus {
  Pending = "PENDING",
  Success = "SUCCESS",
  Failed = "FAILED",
}

function checkStatus(status: PaymentStatus): void {
  console.log("Payment Status:", status);
}

checkStatus(PaymentStatus.Success);

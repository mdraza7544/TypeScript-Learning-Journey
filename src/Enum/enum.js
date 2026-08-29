"use strict";
//todo Enum
//? An enum (enumeration) is used to define a set of named constant values.
//? It is useful when a variable should contain one value from a fixed set of options.
Object.defineProperty(exports, "__esModule", { value: true });
//! Example
var Day;
(function (Day) {
    Day[Day["Monday"] = 0] = "Monday";
    Day[Day["Tuesday"] = 1] = "Tuesday";
    Day[Day["Wednesday"] = 2] = "Wednesday";
    Day[Day["Thursday"] = 3] = "Thursday";
    Day[Day["Friday"] = 4] = "Friday";
    Day[Day["Saturday"] = 5] = "Saturday";
    Day[Day["Sunday"] = 6] = "Sunday";
})(Day || (Day = {}));
let today = Day.Monday;
console.log(today);
//! custom value
var Role;
(function (Role) {
    Role["Admin"] = "ADMIN";
    Role["User"] = "USER";
    Role["Guest"] = "GUEST";
})(Role || (Role = {}));
const userRole = Role.Admin;
console.log(userRole);
//! real world examle
var UserRole;
(function (UserRole) {
    UserRole["Admin"] = "admin";
    UserRole["Manager"] = "manager";
    UserRole["Employee"] = "employee";
})(UserRole || (UserRole = {}));
const user = {
    name: "Ashif",
    role: UserRole.Admin,
};
console.log(user);
//! enum with function
var PaymentStatus;
(function (PaymentStatus) {
    PaymentStatus["Pending"] = "PENDING";
    PaymentStatus["Success"] = "SUCCESS";
    PaymentStatus["Failed"] = "FAILED";
})(PaymentStatus || (PaymentStatus = {}));
function checkStatus(status) {
    console.log("Payment Status:", status);
}
checkStatus(PaymentStatus.Success);

"use strict";
//todo Union Type (|)
//? A union type means a value can be one of several types.
Object.defineProperty(exports, "__esModule", { value: true });
let id;
id = 101;
console.log(id);
id = "ASD1@";
console.log(id);
let paymentStatus;
paymentStatus = "success";
// paymentStatus = "cancelled"; //  Error
//! Example
function formatValue(value) {
    if (typeof value === "string") {
        console.log(value.toUpperCase());
    }
    else {
        console.log(value.toFixed(2));
    }
}
formatValue("ASDF1@");
formatValue(123);

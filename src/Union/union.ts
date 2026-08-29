//todo Union Type (|)
//? A union type means a value can be one of several types.

type Status = "pending" | "success" | "failed";

let id: string | number;
id = 101;
console.log(id);

id = "ASD1@";
console.log(id);

let paymentStatus: Status;
paymentStatus = "success"; 
// paymentStatus = "cancelled"; //  Error

//! Example

function formatValue(value: string | number): void {
    if (typeof value === "string") {
        console.log(value.toUpperCase());
    } else {
        console.log(value.toFixed(2));
    }
}

formatValue("ASDF1@")
formatValue(123)

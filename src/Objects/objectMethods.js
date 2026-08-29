"use strict";
//todo Object Methods
//? That type of method which contain methods
Object.defineProperty(exports, "__esModule", { value: true });
const person = {
    name: "Kalappa",
    greet() {
        console.log(`Hello, I am ${this.name}`);
    },
};
person.greet();

"use strict";
//! Class
//? A class is a blueprint for creating objects.
Object.defineProperty(exports, "__esModule", { value: true });
// ! Basic class example with constructor and this keyword
class Student {
    constructor(course, college) {
        this.course = course;
        this.college = college;
    }
    study() {
        console.log(`${this.course} student from ${this.college} is studying`);
    }
}
const student1 = new Student("Computer Science", "ABC University");
student1.study();

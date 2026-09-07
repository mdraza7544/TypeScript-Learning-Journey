//! Class
//? A class is a blueprint for creating objects.

// ! Basic class example with constructor and this keyword
class Student {
    course: string;
    college: string;

    constructor(course: string, college: string) {
        this.course = course;
        this.college = college;
    }

    study(): void {
        console.log(`${this.course} student from ${this.college} is studying`);
    }
}

const student1 = new Student("Computer Science", "ABC University");

student1.study();



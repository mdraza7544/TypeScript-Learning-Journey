//todo Object Methods
//? That type of method which contain methods

interface Person {
  name: string;
  greet(): void;
}

const person: Person = {
  name: "Kalappa",

  greet(): void {
    console.log(`Hello, I am ${this.name}`);
  },
};

person.greet();

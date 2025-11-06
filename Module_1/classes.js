class Person {
  constructor(name, age, country) {
    this.name = name;
    this.age = age;
    this.country = country;
  }

  showInfo() {
    console.log(`Name: ${this.name}, Age: ${this.age}, Country: ${this.country}`);
  }
}

const person1 = new Person("Ilya", 19, "Belarus");
const person2 = new Person("Anna", 9, "Russia");

person1.showInfo();
person2.showInfo();

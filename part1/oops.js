import { log } from "node:console";
import { loadavg } from "node:os";

let computer = { cpu: 12 };
let lenovo = {
  screen: "HD",
  __proto__: computer,
};
let tomHardware = {};

// console.log(`lenovo`, lenovo.__proto__);

let car = { tyres: 4 };
let tesla = { driver: "ai" };
Object.setPrototypeOf(tesla, car);
// console.log(`tesla`, Object.getPrototypeOf(tesla));

//CONSTRUCTOR FUNCTION
function fourwheeler(make, model) {
  this.make = make;
  this.model = model;
}

let mycar = new fourwheeler("toyota", "camry");
// console.log(mycar);

function tea(type) {
  this.type = type;
  this.describe = function () {
    return `this is a cup of ${this.type}`;
  };
}

let lemontea = new tea("lemontea");
// console.log(lemontea.describe());

function animal(Species) {
  this.Species = Species;
}

animal.prototype.sound = function () {
  return `${this.Species} makes a sound`;
};
let dog = new animal("dog");
// console.log(dog.sound());

class vehicle {
  constructor(make1, model1) {
    this.make1 = make1;
    this.model1 = model1;
  }

  start() {
    return `${this.model1} is a car from ${this.make1}`;
  }
}

//INHERITANCE
class Car1 extends vehicle {
  drive() {
    return `${this.make1} : this is an inheritance example`;
  }
}

let Mycar1 = new Car1("tata", "abc");
// console.log(Mycar1.start());
// console.log(Mycar1.drive());

//ENCAPSULATION
//restricting the direct access to the object data

class bankaccount {
  #balance = 0;
  deposit(amount) {
    this.#balance += amount;
    return this.#balance;
  }

  getbalance() {
    return `$ ${this.#balance}`;
  }
}

let account = new bankaccount();
// console.log(account.getbalance());

//ABSTRACTION
//hiding the complex implementation

class Coffeemachine {
  start() {
    // some information
    return `starting the machine`;
  }

  brewcoffee() {
    //some more information
    return `brewing coffee`;
  }

  pressstarbutton() {
    let msgone = this.start();
    let msgtwo = this.brewcoffee();
    return `${msgone} + ${msgtwo}`;
  }
}

// let mymachine = new Coffeemachine();
// console.log(mymachine.pressstarbutton());

//POLYMORPHISM
//THE ABILITY OF BEING DISPLAYED IN MANY FORMS
class bird1 {
  fly() {
    return `flying`;
  }
}

class penguin extends bird1 {
  fly() {
    return `penguins can't fly`;
  }
}

let mybird = new bird1();
let mypenguin = new penguin();
// console.log(bird1.fly());
// console.log(penguin.fly());

//static method
class calculator{
    static add(a,b){
        return a+b;
    }
}

console.log(calculator.add(2,3));


//getters and setters
class employee{
    constructor(name,salary){
        this.name=name
        this._salary=salary
    }


    get salary(){
        return `you are not allowed to see salary`
    }

    set salary(value){
        if (value < 0){
            console.error("invalid salary")
        } else {
            this._salary = value;
        }
    }
}

let emp = new employee("ronit", -5000)
console.log((emp.salary));


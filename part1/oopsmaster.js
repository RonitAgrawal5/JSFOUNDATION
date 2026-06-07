let car={
    make:"toyota",
    model:"camry",
    year:2020,
    start: function(){
        return `${this.make} car got started in ${this.year}`
    },
}

// console.log(car.start());

function person(name,age){
    this.name=name
    this.age=age
}

let john=new person("john", 20)
console.log(john);

const person = {
    name: "김지훈",
    sayHello: () => {
        console.log("hello~");
    },
    sayGoodBye() {
        console.log("goodbye~");
    }
}

console.log(person.sayHello);
person.sayHello();



let sayGoodBye = () => {
    console.log("goodBye");
}

console.log(sayGoodBye);
sayGoodBye();
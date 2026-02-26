// Falsy 한 값
let f1 = undefined;
let f2 = null;
let f3 = 0;
let f4 = -0;
let f5 = 0n; // big integer에 해당하는 값 아주 큰 값을 저장할때 사용함
let f6 = NaN;
let f7 = "";


// Truthy 한 값
let t1 = {};
let t2 = [];
let t3 = () => { };
let t4 = "hello";
let t5 = 123;
let t6 = function () {
    console.log("heloo");
}

if (t6) {
    console.log("true !");
}

// function printName(person) {
//     console.log(person.name);
// }

// let person = {};
// printName(person);

let a;


console.log(a);
console.log(a == null ? undefined : a.b);
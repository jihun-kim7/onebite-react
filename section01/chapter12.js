// 함수선언

// 선언식
function funcA() {
    console.log("funcA");
}

console.log(funcA);
let varA = funcA;
console.log(varA);
varA();

let varB = function funcB() {
    console.log("funcB");
};

// console.log(varB);
// varB();
// console.log(funcB);
// funcB();




// 1. 함수 표현식은 호이스팅 안됨
let varC = function () { // 익명함수
    console.log("funcC");
};

varC();


// 2. 화살표 함수

let varD = (value) => { return value + 1 };

console.log(varD);
console.log(varD(10));
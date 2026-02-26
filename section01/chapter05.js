// 자바스크립트 타입
// 원시형 : Number, String, Boolean, Undefined, Null
// 객체형 : Object -> Array, Function, RegexExp

// 1. Number Type
// 사칙연산 가능

let inf = Infinity;
let mInf = -Infinity;

// 1* "hello" 같은 말안되는 값 
let num = 27; let num2 = 1.5; let num3 = -20;
let nan = NaN;

// 2. String Type
// 꼭 "" 또는 ''를 써야함
let myName = "jihun";
let firstName = "kim";
// 덧셈연산도 가능
console.log(myName + firstName);

// 백틱 `` 으로 문자열을 만들면 `${myName}` 이런식으로 동적문자열 가능
// 이런 문법을 템플릿 리터럴 문법. 실무에서도 정말 자주 씀
let introudceText = `제 이름은 ${myName} 입니다.`;
console.log(introudceText);


// 3. Boolean 타입
let isTrue = true;
let isFalse = false;

// 4. Null 타입
let empty = null;

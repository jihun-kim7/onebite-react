




let arr1 = [1, 2, 3];
let arr2 = [4, arr1, 5, 6];


// console.log(arr2);



function arr(a1, a2) {
    console.log(a1, a2);
}

// arr(...arr1);


// rest 매개변수 ...rest는 포장하나 더 한다고 생각하면 됨 배열로
function funcB(one, two, ...rest) {
    console.log(one);
    console.log(two);
    console.log(rest);
}

function funcC(arr) {
    console.log(arr);
}

funcB(arr1);
// funcB(...arr1);
// funcC(arr1);


let person = {
    age: "30",
    name: "김지훈",
    hobby: "?"
}


let key = Object.keys(person);

console.log(key);


// for of는 배열에만
for (let key in person) {
    console.log(key);
}


// for in에는 객체에만
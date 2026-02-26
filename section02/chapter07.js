

let arr = [1, 2, 3];


let newArrLength = arr.push(...[4, 5]);

console.log(newArrLength);

console.log(arr);

let poppedItem = arr.pop();

console.log(arr);
console.log(poppedItem);

arr.shift();
console.log(arr);

arr.unshift(5);
console.log(arr);
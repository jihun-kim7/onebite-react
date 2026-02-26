// function main(value) {
//     // console.log(value);
//     value();
// }

// function sub() {
//     console.log("sub");
// }

// main(sub);

// main(function sub() {
//     console.log("sub");
// });


// main(function () {
//     console.log("sub");
// });


// main(() => {
//     return console.log("sub");
// });


function repeat(count, k, callback) {
    for (idx = 1; idx <= count; idx++) {
        callback(idx, k);
    }
}

repeat(5, 3, (idx, k) => {
    console.log(idx * k);
});
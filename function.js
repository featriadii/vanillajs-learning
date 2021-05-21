// function tambahSatu(x = 0) {
//     return x + 1;
// }

// console.log(tambahSatu(1));

// (function (x = 0) {
//     console.log(x + 1);
// })();

// const foo = (x = 0) => {
//     return x + 1
// }

// console.log(foo());

function addSquares(a, b) {
    function square(x) {
        return x * x
    }

    return square(a) + square(b)
}

console.log(addSquares(1, 2));
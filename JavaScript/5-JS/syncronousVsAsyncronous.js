// Js behave syncronously
// console.log("morning");
// console.log("afternoon");
// console.log("evening");

// function greet () {
//     console.log("hello")
// }
// greet();

// function greet2 () {
//     console.log("hello dosto");
// }
// greet();

// console.log("Good night");

// setTimeout(() => {
//     console.log("hello Students")
// }, 3000);

/////////////////////////////////////////////////////////////////////////

//Js behave asynchronously
// console.log("morning");
// console.log("afternoon");
// console.log("evening");
// setTimeout(() => {
//     console.log("Shivang padhlo")
// }, 3000)


// setTimeout(() => {
//     console.log("Shivang ")
// }, 1000)

let count = 8
let time = setInterval(() =>{
console.log("bagho  boom futne wala h")
console.log(count)
count --;
if (count < 1){
    clearInterval(time)
    setTimeout(() => {
        console.log("boom phhot gya");
       }, 3000)
    }
}, 1000)

// setTimeout(() => {
//     console.log("Shivang ")
// }, 1000)

// function greet () {
//     console.log("hello")
// }
// greet();

// function greet2 () {
//     console.log("hello dosto");
// }
// greet2();

/////////////////////////////////////////////////////////////////////////

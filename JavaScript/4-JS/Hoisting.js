// //function hositing

// greet();
// function greet () {
//     console.log("hello");
// }
// //fuction calling before delacreation is done is call hoisting

// //variable (var) hoisting 
// console.log(name);
// var name = "shivang";

// //let and const 

// console.log(age);
// let age = 21;

//map()

// const numbers = [1, 2, 3];
// const doubled = numbers.map(num =>{
//     return num*2;
// });
// console.log(doubled)

// const ages = [10, 20, 30];
// const adults = ages.filter(
//     age => age >= 18
// );
// console.log(adults);

// reduce

// const nums = [20, 30, 15];
// const sum = nums.reduce((acc, curr) =>
// {
//     return acc + curr;
// }, 0);
// console.log(sum)

 // real-world chart

//  const cart = [{price: 600}, {price: 1000}];

//  const total = cart.reduce((sum, item) => {
//     return sum + item.price;
//  } , 10)
//  console.log(total);

let arr = [ -2, 3, 5, 8, -9]
const ans = arr.map( i => i + 2).filter(e => e > 0).reduce((acc, curr) => acc + curr, 0)
console.log(ans);

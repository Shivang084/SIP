let arr = [1, 2, 4, 6, 0, 9];

console.log(arr)
arr.forEach( i => {
    console.log(i);
});

arr.push(20)
arr.push(21)
arr.pop()
console.log(arr)

arr.unshift(30)
arr.shift()
console.log(arr)
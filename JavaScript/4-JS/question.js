//Q1 
const price = [1000, 2000, 3000];
const discountPrice = price.map(price => price*0.9);
console.log(discountPrice);

//Q2

const users = [
    {id:1, name: "Sameer"},
    {id:2, name: "jayant"},
    {id:3, name: "Shivang"}
];
const names = users.map(user => user.name);
console.log(names);

//Q3

const products = [
    {name: "Laptop",price:50000},
     {name: "phone",price:30000}
];
const summary = products.map(product => `${product.name}-${product.price}`);
console.log(summary);

//Filter()
//Q4

const products = [
    
        {name: "Laptop", price:50000},
        {name: "Mouse", price:500},
        {name: "Phone", price:30000}
];

const expensive = products.filter(product => product.price >20000);
console.log(expensive);

//Q4

const users = [
    {name: "Sameer", active: true},
    {name: "rahul", active: false},
    {name: "Amit", active: true},
];
const activeUsers = users.filter(user => user.active);
console.log(activeUsers);

Q5

const products = [
    "iPhone",
    "Headphone",
    "Laptop",
    "Phone Case"
];

const result = products.filter(product =>
    product.toLowerCase().includes("phone")
);
console.log(result);

//Reduce
//Q6

const prices = [1000, 2000, 3000];
const total = prices.reduce((sum, price)=> sum + price,0);
console.log(total);

//Q7
const cart = [
    {name: "laptop", quantity: 2},
    {name: "Mouse", quantity: 3}
];

const totalQuantity = cart.reduce((total,item)=>
total+item.quantity, 0
);
console.log(totalQuantity);


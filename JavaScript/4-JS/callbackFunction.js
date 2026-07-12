// function greet () {
//     console.log("jayant");
// }
// function processUser(callback){
//     callback();
// }
// processUser(greet);


// function greet () {
//     console.log("HEllo");
// }
// function processUser(callback , name){
//     callback() 
//     return name
// }
// processUser(greet , "Shivang");
// console.log(processUser(greet , "Shivang"))

// function paymentSuccess(){
//     console.log("Payment Successful")
// }
// function paymentProcessing(amount , msg) {
//     console.log(`${amount} deducted from account`)
//     msg();
// }
// paymentProcessing(12000, paymentSuccess);


const product= [
    {
        id: 1,
        name: "laptop",
        price: 1200
    },
    {
        id: 2,
        name: "phone",
        price: 1200
    },
    {
        id: 3,
        name: "dress",
        price: 1200
    },
    {
        id: 4,
        name: "bottel",
        price: 1200
    },
]

product.forEach( i =>{
    console.log(i.id, i.name, i.price)
})


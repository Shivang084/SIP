// creating a promise

// const orderFood = new Promise((res,rej) =>{
//     const delivered = true
//     if(delivered) {
//         res("food is successfully deliver to customer")
//     }else {
//         rej("your order has been canclled you'll get your refund within 24-48 working days")
//     }
// });

// orderFood
// .then((result) => {
//     console.log(result);
// })
// .catch((error) =>{ 
//     console.log(error)
// });

// let connection = new Promise((res,rej) =>{
//     console.log("Connect ho rha hai DB se....")
//     console.log("thora wait karo...")
//     setTimeout(() =>{
//         console.log("lo ji hogya connect....😍👌😁👍")
//         res();
//     }, 2000)
// })

// connection
// .then(()=>{
//     console.log("Mera promise fullfill hogya hai")
// })
// .catch(()=> {
//     console.log("promise reject hogya")
// })

// function login(email,password) {
//     return new Promise((res,rej) => {
//         console.log("Aapke credetials verify horhe hai..thora wait kijiye!!");
//         setTimeout(()=>{ 
//             if(email == "shivangkumar2231@gmail.com" && password == "123") {
//                 res({
//                     id: 1,
//                     name: "shivang"
//             })
//             }
//             else{
//                 rej("invalid credentials")
//             }
//         }, 3000)
//     })
// }
// login("shivangkumar2231@gmail.com", "123")
// .then((userData) => {
//     console.log(userData.name);
// })
// .catch((err) => {
//     console.log(err)
// });

// const foodDelivery = new Promise((res, rej) => {
//     console.log("please wait for it")
//     const foodAvailable = false;
//     setTimeout(() => {

//         if (foodAvailable) {
//             res("pizza delivered")
//         } else {
//             rej("sorry babes")
//         }
//     }, 2000)
// });

// foodDelivery
//     .then((message) => {
//         console.log(message);
//     })
//     .catch((error) => {
//         console.log(error)
//     });

function processPayment(amount){
    return new Promise((res,rej) => {
        if (amount>0){
            res(`payment of ₹${amount} succesfully transfer`)
        }else{
            rej("payment fail")
        }
    });
};
processPayment(123)
    .then((message) => {
        console.log(message);
    })
    .catch((error) => {
        console.log(error)
    });

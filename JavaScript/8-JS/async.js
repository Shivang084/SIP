// function greet() {
//     return new Promise((res, rej) => {
//         let delivered = true;
//         if (delivered) {
//             res("Delivered hogya")
//         } else {
//             rej("deliverd nhi hua");
//         }
//     })
// }
// // greet()
// // .then((msg)=>{
// //     consle.log(msg)
// // })
// // .catch((err) => {
// //     console.log(err)
// // })
// async function print() {
//     try {
//         const msg = await greet()
//         console.log(msg);
//         console.log("hello")
//     }
//     catch (err) {
//         console.log(err)
//     }
// }
// print()

////////////////////////////////////////////////////

// function connection() {
//     return new Promise((res, rej) => {
//         console.log("Connect ho rha hai DB se....")
//         console.log("thora wait karo...")
//         setTimeout(() => {
//             console.log("lo ji hogya connect....😍👌😁👍")
//             res();
//         })
//     })
// }

// async function login() {

//     const msg = await connection()
//     console.log("hello")

// }
// login()
///////////////////////////////////////////////////////

// function login(email, password) {
//     return new Promise((res, rej) => {
//         console.log("Aapke credetials verify horhe hai..thora wait kijiye!!");
//         setTimeout(() => {
//             if (email == "shivangkumar2231@gmail.com" && password == "123") {
//                 res({
//                     id: 1,
//                     name: "shivang"
//                 })
//             }
//             else {
//                 rej("invalid credentials")
//             }
//         }, 3000)
//     })
// }
// async function mail() {
//     try {
//         const msg = await login("shivangkumar2231@gmail.com" ,"123")
//         console.log(msg);
//         console.log("hello")
//     }
//     catch (err) {
//         console.log(err)
//     }
// }
// mail()

//////////////////////////////////////////////////
// function loginUser(profile) {
//     return new Promise((res,rej) => {
//     console.log("Aap login horhe hai.....")

//     setTimeout(() => {
//         console.log("Aap login hochuke hai")
//         res()
//     }, 2000)
//     })
// }

// function getProfile(order) {
//     return new Promise((res,rej) => {
//     console.log("Aapka profile fetch horha hai")

//     setTimeout(() => {
//         console.log("Aapka profile fetch hogya ")
//         res()
//     }, 2000)

//     })
// }

// function getOrder(pay) {
//     return new Promise((res,rej) => {
//     console.log("apka order ready horh hai")

//     setTimeout(() => {
//         console.log("Aapka order ready hogya")
//         res()
//     }, 2000)
// })
// }

// function payment() {
//     return new Promise((res,rej) => {
//     console.log("payment processing")

//     setTimeout(() => {
//         console.log("payment done")
//         res()
//     }, 3000)
//     })
// }

// async function login() {

//     const msg1 = await loginUser()
//     const msg2 = await getProfile()
//     const msg3 = await getOrder()
//     const msg4 = await payment()
//     console.log("hello")
// }
// login()

/////////////////////////////////////////////////////////

function verifyNumber(num) {
    return new Promise((res, rej) => {
        console.log("apke credential verfy horhe hai.. kripiya krke pratiska kijiye");
        setTimeout(() => {
            if (num == 7484015783) {
                console.log("number verfied. OTP send to your phone number ")
                res(6665)
            }else{
                rej("invalide phone number")
            }
        }, 2000)
    })
} 

function verifyOTPr(userOTP , actualOTP) {
    return new Promise((res, rej) => {
        console.log("apke credential verfy horhe hai.. kripiya krke wait kijiya+");
        setTimeout(() => {
            if (userOTP == actualOTP) {
                console.log("Welcme boss ")
                res()
            }else{
                rej("aap paraye ho")
            }
        }, 2000)
    })
} 


async function auto() {
    try {
        const otp = await verifyNumber(7484015783)
        console.log(otp)
        const welcome = await verifyOTPr(6666, otp)
    }
    catch(err){
        console.log(err);
    }
}
auto()
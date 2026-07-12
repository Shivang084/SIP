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

//     // console.log(userData.name);
//     return userData

// })
// .then((data) => {
//     console.log(data);
//     return data.name;
// })

// .then((info) => {
//     console.log(info)
// })


// .catch((err) => {
//     console.log(err)
//     });


//------------------------------------------------------------------------------//

function loginUser(profile) {
    return new Promise((res,rej) => {
    console.log("Aap login horhe hai.....")
        
    setTimeout(() => {
        console.log("Aap login hochuke hai")
        res()
    }, 2000)
    })
}

function getProfile(order) {
    return new Promise((res,rej) => {
    console.log("Aapka profile fetch horha hai")

    setTimeout(() => {
        console.log("Aapka profile fetch hogya ")
        res()
    }, 2000)

    })
}

function getOrder(pay) {
    return new Promise((res,rej) => {
    console.log("apka order ready horh hai")

    setTimeout(() => {
        console.log("Aapka order ready hogya")
        res()
    }, 2000)
})
}

function payment() {
    return new Promise((res,rej) => {
    console.log("payment processing")

    setTimeout(() => {
        console.log("payment done")
        res()
    }, 3000)
    })
}

// loginUser(() => {
//     getProfile(()=> {
//         getOrder(() => {
//             payment();
//         });
//     });
// })
loginUser()
.then(getProfile)
.then(getOrder)
.then(payment)

.catch((err) =>  {
    console.log("kuch to garbad hai daya")
})
//q1

function greet(name) {
    console.log(`hello ${name}`);
}
greet("Sameer");

//q2

function calculateTotal(price , quantity) {
    return price * quantity
}
console.log(calculateTotal(500,3));

//q3

function foodDelivery(fee = 40) {
    return fee;
}
console.log(foodDelivery());
console.log(foodDelivery(60));

//q4

function checkEligibility(age){
    if(age>18){
       return "you are eligibile"
    }else{
        return "your are not eligibile"
    }

}
console.log(checkEligibility(20));

//q5

const calculator = function (mp , sp){
    return mp - sp
}
console.log(calculator(1000,899));

//q6
const rupeeToDollar = (rupee) => {
    return rupee/94
}
console.log(rupeeToDollar(9400))


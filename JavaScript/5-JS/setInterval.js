// setInterval(useCallback, delay)

// setInterval(function(){
//     console.log("Time se class min aao ")
// }, 100);

// let count = 7;
// const timer = setInterval(() => {
//     console.log(count);
//     count--;
//     if (count<0) {
//         clearInterval(timer);
//     }
// }, 1000);/

//     let count = 0;
//     const timer = setInterval(() => {
//     const currenttimer = new Date();
//     console.log(currenttimer.toLocaleTimeString());
//     count++;
//     if (count >=5) {
//         clearInterval(timer);
//     }
// }, 1000);

// let count = 1;
// setInterval(() => {
//     console.log(2 * count);
//     if(count >=11){
//         clearInterval(count)
//     }
//     count++;
// }, 1000);

let count = 1;
const timer = setInterval(() => {
    console.log(count * 2);
    count++
    if (count>=11) {
        clearInterval(timer);
    }
}, 1000);


  
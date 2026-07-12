const sunstone = () => {
    console.log("welcome to 100% Placement community.")
}
sunstone();

const sunstone2 =  (batch) => {
    console.log(`Welcome to 100% placement community ${batch} batch.`)
}
sunstone2(2027);

const sunstone3 =  (course,batch) => {
    console.log(`Welcome to 100% placement community ${course} course ${batch} batch.`)
}
sunstone3("BCA" , 2027);

// const totalStudent = (BCA, BTECH, MBA, MCA) => {
//     return BCA + BTECH + MBA + MCA
// }
//or

const totalStudent = (BCA, BTECH, MBA, MCA) =>   BCA + BTECH + MBA + MCA


console.log(totalStudent(100 , 200, 100, 200));
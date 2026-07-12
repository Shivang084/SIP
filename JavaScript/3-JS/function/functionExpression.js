const sunstone = function() {
    console.log("welcome to 100% Placement community.")
}
sunstone();

const sunstone2 = function (batch) {
    console.log(`Welcome to 100% placement community ${batch} batch.`)
}
sunstone2(2027);

const sunstone3 = function (course,batch) {
    console.log(`Welcome to 100% placement community ${course} course ${batch} batch.`)
}
sunstone3("BCA" , 2027);

const totalStudent = function(BCA, BTECH, MBA, MCA) {
    return BCA + BTECH + MBA + MCA
}
console.log(totalStudent(100 , 200, 100, 200));
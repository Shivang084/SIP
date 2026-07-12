const express = require('express')
const path = require('path')
const app = express()
const PORT = 3000;

app.use(express.static(path.join(__dirname, 'public')))
// app.use(express.urlencoded({extended:true}));
app.use(express.json())

// app.get("/add", (req, res) => {
//     const { inpt } = req.query;
//     res.send(`My task is ${inpt}`)
// });
// app.post("/add", (req, res) => {
//     const { inpt } = req.body;
//     res.send(`My task is ${inpt}`)
// });
let todos = ["dancing"];

app.get('/addtask',(req , res) => {
    let {work} = req.query;
    console.log(work);
    if (work !== ""){
        todos.push(work);
    }
    res.redirect('/todos')
})
app.get('/todos', (req,res) => {
    res.send(todos);
})

app.listen(PORT, () =>{
    console.log(`Server is listening at ${PORT}`)
})
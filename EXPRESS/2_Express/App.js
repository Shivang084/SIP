const express = require("express")
const app = express();
const path = require('path')
const PORT = 3000;


app.get('/', (req,res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
})

//Params '/about:name;
app.get('/about:name', (req , res) =>{
    res.send(`<h1>Hello this side ${req.params.name}</h1>`)
})
// query Parameter '/about?name=shivang//
app.get('/city', (req , res) => {
    res.send(`<h1> hello this side ${req.query.name}, ${req.query.address}</h1>`)
})



// Query Parameters for name and college

app.get('/details', (req, res) => {
    res.send(`<h1>Hello! My Nameis ${req.query.name}, i studied in ${req.query.college}</h1>`);
});

app.listen(PORT, () => {
    console.log(`server running at ${PORT}`);
});
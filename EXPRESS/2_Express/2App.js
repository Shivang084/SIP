const express = require("express")
const app = express();
const path = require('path')
const PORT = 3000;

app.use(express.static(path.join(__dirname, 'public')))
app.use(express.urlencoded({extended:true}));

app.get("/submit", (req, res) => {
    // res.send(`my name is ${req.query.username} and i lived in ${req.query.city}`)
    const { username, city } = req.query;
    res.send(`My name is ${username} and my city is ${city}`)
})

//post method
app.post("/submit", (req, res) => {
    const { username, city } = req.body;
    res.send(`my name is ${username} and my city is ${city}`);
})



app.listen(PORT, () => {
    console.log(`server running at ${PORT}`);
});

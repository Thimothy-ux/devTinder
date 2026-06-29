const express = require("express");

const app = express();


app.get("/",(req,res) => {

    res.send("Response sended properly!");

});

app.post("/test", (req,res) => {

    res.send("Post was executed!");

})

app.use("/",(req,res) => {

    res.send("Test is Working!");

});


app.listen(3000, () => {

    console.log("Server started successfully!");

});

const express = require("express");

const app = express();

app.use("/test", (req,res) => {

    res.send("Working..!")

});

app.use("/",(req,res) => {

    res.send("Test is Working!");

});




app.listen(3000, () => {

    console.log("Server started successfully!")

});

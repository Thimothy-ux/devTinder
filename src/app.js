const express = require("express");
const { connectDB } = require("./config/database");
const { User } = require("./models/User");

const app = express();


app.use("/", (req, res, next) => {

    next();

});

app.post("/signin", async (req, res) => {

    try {

        const UserDocument = new User({
            name: "Thimothy",
            empid: "2026",
            designation: "Consultent"
        })

        await UserDocument.save();

        res.status(201).send("Document saved successfully!");

    } catch (error){

        res.status(500).send("Something went wrong ", error.message);

    }
  
})


connectDB.then((res) => {

    console.log("DB connection established");

    app.listen(3000, () => {

        console.log("Server started successfully!");

    });

})
    .catch((err) => {
        console.log("Error : ", err);
    })




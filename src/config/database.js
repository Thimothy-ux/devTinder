const mongoose = require("mongoose");

const connectDB = mongoose.connect("mongodb+srv://Thimothy24:MUufQoN3uRihLeLf@cluster0.s8z55p7.mongodb.net/devTinder");


module.exports = { connectDB }
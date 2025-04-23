require("dotenv").config();

const mongoose = require("mongoose");

const dbCon = async () => {
    await mongoose.connect("mongodb+srv://agustingalvez0901:THkCiJopZTDK4GbM@movies.umq9tl9.mongodb.net/Movies?retryWrites=true&w=majority&appName=Movies");
    console.log(process.env.MONGO_URI);
}

module.exports = dbCon;
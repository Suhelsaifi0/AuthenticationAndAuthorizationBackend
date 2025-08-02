const mongoose = require("mongoose");

require("dotenv").config();

exports.connect = () => {
    mongoose.connect(process.env.MONGODB_URL,{
        useNewUrlParser: true,
        useUnifiedTopology:true
    })
    .then(() => {
        console.log("Database connected successfuly")
    })
    .catch((err) => {
        console.log("Database Connection Issues");
        console.log(err);
        process.exit(1);
    });
}
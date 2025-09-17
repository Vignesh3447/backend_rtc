const mongoose=require("mongoose");
require("dotenv").config();

//MONGOURL=process.env.MONGOURL
const connectDB =async ()=>{
    try {
       await mongoose.connect(process.env.MONGOURL)
       console.log("success fully connected");
       
    } catch (error) {
        console.error(err.message);
        process.exit(1);
        
    }
}

module.exports = connectDB;
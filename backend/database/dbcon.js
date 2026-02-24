const mongoose = require('mongoose');

function dbconnect() {
    mongoose.connect('mongodb://localhost:27017/bcaquickbite',)
    .then(function(){

    console.log("Connected to MongoDB successfully")
    })
    .catch(function(){
    console.log("Error connecting to MongoDB:")
    })
}




// const userSchema = mongoose.Schema({
//     fullname:String,
//     email:String,
//     password:String
// })

// const CUSTOMER = mongoose.model("Customer", userSchema)

// CUSTOMER.insertOne({fullname:"sam",email:"sam18@gmail.com",password:"123456"})
// .then(function(result){console.log("query is executed successfully",result)})
// .catch(function(err){console.log("Error executing query", err)})


module.exports = dbconnect;

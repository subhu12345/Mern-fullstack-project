const mongoose = require("mongoose")

const userschema = mongoose.Schema({
    fullname:String,
    email:String,
    password:String
})

const CUSTOMER = mongoose.model("customer", userschema)

module.exports = CUSTOMER
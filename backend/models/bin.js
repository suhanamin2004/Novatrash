const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const binSchema = new Schema({
    name: String,
    area: String,
    city: String,
    pincode: String,
    binType: String,
    latitude: Number,
    longitude: Number,
    status:{
        type:Number,
        default:0
    }
   
});

const bin = mongoose.model("bin", binSchema);
module.exports = bin;
const mongoose = require("mongoose");

const Schema = mongoose.Schema;
const bioGasSchema = new Schema({
    orgname: String,
    username: String,
    email: String,
    phone: Number,
    address: String,
    status:{
        type:Boolean,
        default:false
    }
});
const bioGas = mongoose.model("recycle", bioGasSchema);
module.exports = bioGas;
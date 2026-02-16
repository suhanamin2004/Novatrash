const mongoose = require("mongoose");
mongoose.connect("mongodb://localhost:27017/segretech");
const Schema = mongoose.Schema;
const bioAuthSchema = new Schema({
    username: String,
    password: String,
   
});
const bioAuth = mongoose.model("recycleAuth", bioAuthSchema);
module.exports = bioAuth;
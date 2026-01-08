const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const biogasSchema = new Schema({
     username: String,
    password: String,
  
});
const corpAuth = mongoose.model("corpAuth", biogasSchema);
module.exports = corpAuth;
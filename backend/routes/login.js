const express = require("express");
const router = express.Router();
const corpAuth = require("../models/corpAuth");
const biogasAuth = require("../models/bioAuth");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

router.post("/biogas", async (req, res) => {
   
    
    try {
        const { username, password } = req.body;
        const user = await biogasAuth.findOne({ username });
       
        
        if (!user) {
            return res.status(401).json({ message: "nobody there" });
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
       
      
        
        if (!isPasswordValid) {
            return res.status(401).json({ message: "Invalid  password" });
        }
        res.status(200).json({ message: "Login successful" });
    } catch (err) {
        console.log(err);
        
        res.status(500).json({ message: err.message });
    }
});

router.post("/corporation", async (req, res) => {
    
    
   
    
    try {
        const { username, password } = req.body;
       
        
        const user = await corpAuth.findOne({ username });
       
        
        if (!user) {
           
            return res.status(401).json({ message: "nobody there" });
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
       
      
        
        if (!isPasswordValid) {
            return res.status(401).json({ message: "Invalid  password" });
        }
        res.status(200).json({ message: "Login successful" });
    } catch (err) {
        console.log(err);
        
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
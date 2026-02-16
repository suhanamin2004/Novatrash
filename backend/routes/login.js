const express = require("express");
const router = express.Router();
const corpAuth = require("../models/corpAuth");
const recycleAuth = require("../models/recycleAuth");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

router.get("/recyclereg",async(req,res)=>{
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash("recycle@2025", salt);
    const recycle=await recycleAuth.create({

        
      username:"recycle",
      password:hashedPassword
      
    })
    if(recycle){
        res.send("Done")
    }
})

router.post("/recycle", async (req, res) => {
   
    
    try {
        const { username, password } = req.body;
        const user = await recycleAuth.findOne({ username });
       
        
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
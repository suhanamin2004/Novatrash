const express = require("express");
const router = express.Router();

const recycle = require("../models/recycle");

router.post("/", async (req, res) => {
    try {
       
        
     
        const addBio = await  recycle.create({
            orgname: req.body.organizationName,
            username: req.body.ownerName,
            email: req.body.email,
            phone: req.body.phone,
            address: req.body.address,
        
        });
        res.status(200).json(addBio);
    } catch (err) {
        res.status(500).json(err);
    }
})

module.exports = router
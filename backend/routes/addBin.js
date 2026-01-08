

const express = require("express");
const router = express.Router();
const cors = require("cors");
const bin = require("../models/bin");

router.use(express.json());
router.use(cors());

router.post("/", async (req, res) => {
  try {
   
    const savedBin = await  bin.create({
        name: req.body.binname,
        area: req.body.area,
        city: req.body.city,
        pincode: req.body.pincode,
        binType: req.body.binType,
        latitude: req.body.latitude,
        longitude: req.body.longitude,
    
    });
    res.status(200).json(savedBin);
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;

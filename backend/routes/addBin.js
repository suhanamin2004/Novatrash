const express = require("express");
const router = express.Router();
const cors = require("cors");
const Bin = require("../models/bin");

router.use(express.json());
router.use(cors());


router.post("/", async (req, res) => {
  try {
        const { binname, area, city, pincode, binType, latitude, longitude } = req.body;

        
        if (!binname || !latitude || !longitude) {
            return res.status(400).json({ message: "Missing required fields" });
        }

        
        const existingBin = await Bin.findOne({ name: binname });
        if (existingBin) {
            return res.status(409).json({ message: `Bin ID ${binname} is already registered.` });
        }

        
        const newBin = new Bin({
            name: binname,
            area,
            city,
            pincode,
            binType,
            latitude: parseFloat(latitude),
            longitude: parseFloat(longitude)
        });

        await newBin.save();
        res.status(201).json({ message: "Bin registered successfully", bin: newBin });

    } catch (error) {
        console.error("Error adding bin:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
});

module.exports = router;

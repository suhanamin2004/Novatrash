const express = require("express");
const router = express.Router();

const bin = require("../models/bin");

router.get('/:id', async (req, res) => {
    try{
        const trackbin= await bin.findOne({ _id: req.params.id });
        res.status(200).json(trackbin);
    }catch (err) {
        res.status(500).json(err);
      }


    })

module.exports = router
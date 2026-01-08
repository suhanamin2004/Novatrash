const express = require("express");
const router = express.Router();

const biogas = require("../models/biogas");

router.get("/", async (req, res) => {
    try {
    const bio= await biogas.find();
   

      res.status(200).json(bio);
    } catch (err) {
      res.status(500).json(err);
    }
    
})

router.put("/:id", async (req, res) => {
    try {
       
        const updatedApp = await biogas.findOneAndUpdate({ _id: req.params.id }, { status:true }, { new: true });

        if(updatedApp){
            //Node mailer

            //Send mail
        }
        res.status(200).json(updatedApp);
    } catch (err) {
        res.status(500).json(err);
    }
})

module.exports = router
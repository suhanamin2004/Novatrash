const express = require("express");
const nodemailer = require("nodemailer");
const router = express.Router();

const recycle = require("../models/recycle");

router.get("/", async (req, res) => {
    try {
    const bio= await recycle.find();
   

      res.status(200).json(bio);
    } catch (err) {
      res.status(500).json(err);
    }
    
})

router.put("/:id", async (req, res) => {
   
    try {
       //console.log(req.params.id);
        const updatedApp = await recycle.findOneAndUpdate({ _id: req.params.id }, { status:true }, { new: true });
        //console.log(updatedApp);

        if(updatedApp){
            //Node mailer
            const email = updatedApp.email;


  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
      user: "zorofurryking@gmail.com",
      pass: "wnxszfgfdtivrmrf",
    },
  });


  const info = await transporter.sendMail({
    from: "zorofurryking@gmail.com",
    to: email,
    subject: "Account Approved",
    text: `

Your account has been approved.

Login Credentials:

Your Username: recycle

Your Password: recycle@2025

Thank You for choosing NovaTrash

Regards,
NovaTrash Team
      `,
  });

 // console.log("Email sent!");
            //Send mail
        }
        res.status(200).json(updatedApp);
    } catch (err) {
        res.status(500).json(err);
    }
})

module.exports = router
const express = require("express");
const router = express.Router();
const Bin = require("../models/bin"); 

/*const mqtt = require("mqtt");
const client = mqtt.connect("mqtt://broker.hivemq.com:1883");





client.on("connect", () => {
  console.log("Connected to MQTT broker");
  client.subscribe("suhan/bins/#");
});



client.on("message", async (topic, message) => {
  try {
    const data = JSON.parse(message.toString());
    console.log("MQTT Update:", data);

   

    const updatedBin = await Bin.findOneAndUpdate(
      { binId: data.binId },           
      {
        percentage: data.percentage
      
      },
      { new: true }
    );
    console.log(updatedBin);
    

    console.log(`DB Updated → ${data.binId}: ${data.percentage}%`);
  } 
  catch (err) {
    console.error("MQTT processing error:", err);
  }
});
*/



router.get("/", async (req, res) => {
  try {
    const bins = await Bin.find();
    res.status(200).json(bins);
  } catch (err) {
    res.status(500).json(err);
  }
});


router.get("/getBins", async (req, res) => {
  try {
    const bins = await Bin.find({ binType: "plastic" });
    res.status(200).json(bins);
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;

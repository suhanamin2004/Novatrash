const express = require("express");
const router = express.Router();

const mqtt = require("mqtt");
const client = mqtt.connect("mqtt://broker.hivemq.com:1883");

client.on("connect", () => {
    console.log("Connected to MQTT broker");
     client.subscribe("bins/#");
});



router.get("/servo1/:mode", (req, res) => {
  client.publish("suhan/servo1", req.params.mode);
  res.send(`Servo 1 => ${req.params.mode}`);
});

router.get("/servo2/:mode", (req, res) => {
  client.publish("suhan/servo2", req.params.mode);
  res.send(`Servo 2 => ${req.params.mode}`);
});

module.exports = router;
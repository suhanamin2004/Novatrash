const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt= require("jsonwebtoken");
const http = require("http");
const { Server } = require("socket.io");
const mqtt = require("mqtt");

const addBinRoute = require("./routes/addBin");
const getBinRoute = require("./routes/getBins");
const addBioRoute = require("./routes/biogasRegister");
const getVerifyRoute = require("./routes/getBiogasApp");
const loginRoute = require("./routes/login");
const trackRoute = require("./routes/track");
const binComp = require("./routes/binComp");




const path = require("path");


app.use(express.json());
app.use(cors());
app.use("/images", express.static(path.join(__dirname, "/images")));

mongoose.connect("mongodb://localhost:27017/segretech");


const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" }
});

const Bin = require("./models/bin");

// Corporation
// username: corporation
//passsword: corporation@2025


//Biogas
//username: biogas
//password: biogas@2025


app.use("/api/addBin", addBinRoute);
app.use("/api/getBins", getBinRoute);
app.use("/api/biogasRegister", addBioRoute);
app.use("/api/getBiogasApplications",getVerifyRoute);
app.use("/api/verifyBiogasApplication",getVerifyRoute);
app.use("/api/bio", getBinRoute);
app.use("/api/login",loginRoute);
app.use("/api/track",trackRoute);
app.use("/api/bin",binComp);




const mqttClient = mqtt.connect("mqtt://broker.hivemq.com");

/*mqttClient.on("connect", () => {
  console.log("✅ MQTT connected");
  mqttClient.subscribe("segtech/dustbin/trigger", (err) => {
    if (err) console.log("❌ MQTT subscribe error", err);
    else console.log("📡 Subscribed to segtech/dustbin/trigger");
  });
});

mqttClient.on("message", (topic, message) => {
  console.log("📩 MQTT RECEIVED:", message.toString());

  io.emit("bin-trigger", {
    status: message.toString(),
    time: Date.now()
  });
});*/


io.on("connection", (socket) => {
 // console.log("🔌 React connected:", socket.id);
});
//const fs = require("fs");

app.post("/upload", (req, res) => {
  console.log("📥 Upload endpoint hit");

  if (!req.body.image) {
    return res.status(400).json({ success: false });
  }

  const base64Data = req.body.image.replace(
    /^data:image\/jpeg;base64,/,
    ""
  );

  // Ensure images folder exists
  const imageDir = path.join(__dirname, "images");
  if (!fs.existsSync(imageDir)) {
    fs.mkdirSync(imageDir);
  }

  const filename = `image_${Date.now()}.jpg`;
  const filepath = path.join(imageDir, filename);

  fs.writeFileSync(filepath, base64Data, "base64");

  console.log("💾 Image saved:", filename);

  res.json({
    success: true,
    url: `/images/${filename}`
  });
});





app.get("/servo1/:mode", (req, res) => {
  const mode = req.params.mode.toUpperCase();
 // console.log(mode);
  

  mqttClient.publish(
    "suhan/servo1",
    mode,
   // { retain: true }   // 🔥 THIS IS REQUIRED
  );

  console.log("Servo1 command:", mode);
  res.send(`Servo 1 => ${mode}`);
});



app.get("/servo2/:mode", (req, res) => {
  mqttClient.publish("suhan/servo2", req.params.mode);
   console.log("Hiii dry mm");
  res.send(`Servo 2 => ${req.params.mode}`);
});


// store latest values

mqttClient.on("connect", () => {
  console.log("✅ MQTT connected");

  mqttClient.subscribe([
    "segtech/dustbin/trigger",
    "suhan/bins/#"
  ]);

 // console.log("📡 Subscribed to MQTT topics");
});

// ================= MQTT MESSAGE HANDLER =================
mqttClient.on("message", async (topic, message) => {
  const raw = message.toString();
 // console.log("RAW MQTT:", topic, raw);

  // ---------- OBJECT DETECTION ----------
  if (topic === "segtech/dustbin/trigger") {
    io.emit("bin-trigger", {
      status: raw,
      time: Date.now()
    });
    return;
  }

  // ---------- BIN PERCENTAGE ----------
  if (topic.startsWith("suhan/bins/")) {

    if (!raw.startsWith("{")) return;

    try {
      const payload = JSON.parse(raw);

      if (
        typeof payload.binId !== "string" ||
        typeof payload.percentage !== "number"
      ) return;

      const bin = await Bin.findOneAndUpdate(
        { name: payload.binId },
        {
          status: payload.percentage,
          lastUpdated: Date.now()
        },
        { new: true }
      );

     

      io.emit("bin-update", bin);

      //console.log(
      //  `📥 BIN UPDATE → ${payload.binId}: ${payload.percentage}%`
     // );

    } catch (err) {
      console.error("❌ MQTT handler error:", err.message);
    }
  }
});



// ================= REST API =================
/*app.get("/bins", (req, res) => {
  res.json(binData);
});*/

server.listen(4000, () => {
  console.log("🚀 Backend running on port 4000");
});
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const http = require("http");
const { Server } = require("socket.io");
const mqtt = require("mqtt");
const recycleAuth = require("./models/recycleAuth");


const addBinRoute = require("./routes/addBin");
const getBinRoute = require("./routes/getBins");
const addBioRoute = require("./routes/recycleRegister");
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
const io = new Server(server, { cors: { origin: "*" } });

const Bin = require("./models/bin");

// ROUTES
app.use("/api/addBin", addBinRoute);
app.use("/api/getBins", getBinRoute);
app.use("/api/biogasRegister", addBioRoute);
app.use("/api/getBiogasApplications", getVerifyRoute);
app.use("/api/verifyBiogasApplication", getVerifyRoute);
app.use("/api/bio", getBinRoute);
app.use("/api/login", loginRoute);
app.use("/api/track", trackRoute);
app.use("/api/bin", binComp);

// MQTT CLIENT
const mqttClient = mqtt.connect("mqtt://broker.hivemq.com");

mqttClient.on("connect", () => {
  console.log("✅ MQTT connected");

  mqttClient.subscribe(
    ["segtech/dustbin/trigger", "suhan/bins/#"],
    (err) => {
      if (err) console.error("❌ MQTT Subscribe Failed", err);
      else console.log("📡 Subscribed to MQTT topics");
    }
  );
});

// ================= MQTT MESSAGE HANDLER =================
mqttClient.on("message", async (topic, message) => {
  const raw = message.toString();

  if (topic === "segtech/dustbin/trigger") {
    io.emit("bin-trigger", {
      status: raw,
      time: Date.now()
    });
    return;
  }

  if (topic.startsWith("suhan/bins/")) {
    if (!raw.startsWith("{")) return;

    try {
      const payload = JSON.parse(raw);
      console.log(payload);
      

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
        { new: true, upsert: false } // 🔧 SAFE FIX
      );

      if (!bin) return;

      io.emit("bin-update", bin);

    } catch (err) {
      console.error("❌ MQTT handler error:", err.message);
    }
  }
});

// ================= SERVO APIs =================
app.get("/servo1/:mode", (req, res) => {
  const mode = req.params.mode.toUpperCase();

  mqttClient.publish(
    "suhan/servo1",
    mode,
    { retain: false} // 🔧 IMPORTANT FIX
  );

  res.send(`Servo 1 => ${mode}`);
});

/*app.get("/clear-servo1", (req, res) => {
  mqttClient.publish(
    "suhan/servo1",
    "",          // empty message
    { retain: true }   // overwrite stored one
  );

  res.send("Cleared");
});*/


app.get("/servo2/:mode", (req, res) => {
  mqttClient.publish(
    "suhan/servo2",
    req.params.mode,
    { retain: false }
  );

  res.send(`Servo 2 => ${req.params.mode}`);
});

// ================= IMAGE UPLOAD =================


// ================= START SERVER =================
server.listen(4000, () => {
  console.log("🚀 Backend running on port 4000");
});

const mqtt = require("mqtt");

const broker = "mqtt://broker.hivemq.com";
const topic = "suhan/esp32/test";

const client = mqtt.connect(broker);

client.on("connect", () => {
  console.log("✅ Connected to HiveMQ");
  client.subscribe(topic);
});

client.on("message", (topic, message) => {
  console.log("📩 From ESP32:", message.toString());
});

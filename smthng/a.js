const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

let clients = [];

app.get("/trigger-stream", (req, res) => {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  clients.push(res);
});

app.get("/trigger", (req, res) => {
  clients.forEach(client => client.write("data: trigger\n\n"));
  res.send("Triggered");
});

app.listen(3000, () => console.log("Trigger server running"));

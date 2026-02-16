import { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";
import * as tf from "@tensorflow/tfjs";

// 🔗 Use your ngrok backend URL here
//const SERVER_URL = "https://9b1tg2zl-4000.inc1.devtunnels.ms";
const SERVER_URL = "http://localhost:4000";
const socket = io(SERVER_URL);

export default function CameraPage() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const modelRef = useRef(null);

  const [cameraReady, setCameraReady] = useState(false);
  const [preview, setPreview] = useState(null);
  const [status, setStatus] = useState("Waiting...");
  const [logText, setLogText] = useState("Logs:\n");

  // 🧾 Log helper
  function addLog(msg) {
    console.log(msg);
    setLogText(prev => prev + msg + "\n");
  }

  // 🎥 Start Camera
  useEffect(() => {
    async function startCamera() {
      try {
        if (!navigator.mediaDevices) {
          addLog("❌ mediaDevices not supported");
          return;
        }

        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "environment" }
        });

        const video = videoRef.current;
        video.srcObject = stream;

        video.onloadedmetadata = () => {
          video.play();
          setCameraReady(true);
          addLog("🎥 Camera ready");
        };

      } catch (err) {
        addLog("❌ Camera error: " + err.message);
      }
    }

    startCamera();
  }, []);

  // 🧠 Load AI Model
  useEffect(() => {
    async function loadModel() {
      try {
        addLog("⏳ Loading model...");
        const model = await tf.loadLayersModel("/models/model.json");
        modelRef.current = model;
        addLog("✅ Model loaded successfully");
      } catch (err) {
        addLog("❌ Model load failed");
      }
    }

    loadModel();
  }, []);

  // 📩 Listen for Trigger
  useEffect(() => {
    socket.on("bin-trigger", () => {
      addLog("📩 Trigger received");

      if (!cameraReady) {
        addLog("⏳ Camera not ready yet");
        return;
      }

      captureImage();
    });

    return () => socket.off("bin-trigger");
  }, [cameraReady]);

  // 📸 Capture Image
  function captureImage() {
  addLog("📸 captureImage called");

  const video = videoRef.current;
  const canvas = canvasRef.current;

  if (!video || !canvas) {
    addLog("❌ Video or canvas missing");
    return;
  }

  if (video.videoWidth === 0) {
    addLog("⏳ Video not ready, retrying...");
    setTimeout(captureImage, 500);
    return;
  }

  // 🔥 Extra delay for mobile frame render
  setTimeout(() => {
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0);

    const image = canvas.toDataURL("image/jpeg");
    setPreview(image);

    addLog("✅ IMAGE CAPTURED");

    predictImage(canvas);
  }, 400);
}

  // 🧠 Predict Image
  function predictImage(canvas) {
    if (!modelRef.current) {
      addLog("❌ Model not loaded yet");
      return;
    }

    tf.tidy(() => {
      const tensor = tf.browser
        .fromPixels(canvas)
        .resizeNearestNeighbor([224, 224])
        .toFloat()
        .div(255.0)
        .expandDims(0);

      const prediction = modelRef.current.predict(tensor);
      const scores = prediction.dataSync();

      const plastic = scores[0];
      const other = scores[1];
      const unknown = scores[2];

      addLog(
        `🧠 Scores → Plastic:${plastic.toFixed(2)} Other:${other.toFixed(2)} Unknown:${unknown.toFixed(2)}`
      );

      if (plastic > other && plastic > 0.75) {
        addLog("🟢 Plastic detected → Servo1");
        send("servo1/OPEN");
        setStatus("Plastic detected");
      } else if (other > plastic && other > 0.75) {
        addLog("🔵 Other waste → Servo2");
        send("servo2/OPEN");
        setStatus("Other waste detected");
      } else {
        addLog("⚪ No confident detection");
        setStatus("Uncertain object");
      }
    });
  }

  // 🔌 Send Servo Command
  async function send(endpoint) {
    try {
      await fetch(`${SERVER_URL}/${endpoint}`);
      addLog("📡 Servo command sent: " + endpoint);
    } catch (err) {
      addLog("❌ Servo API error");
    }
  }

  // 🖥️ UI
  return (
    <>
      <h2>Smart Dustbin Camera</h2>
      <p>Status: {status}</p>

      <video ref={videoRef} autoPlay playsInline width="300" />
      <canvas ref={canvasRef} hidden />

      {/* Manual test button */}
      <br />
      <button onClick={captureImage}>
        Test Capture
      </button>

      {/* Preview */}
      {preview && (
        <>
          <h4>Preview</h4>
          <img src={preview} width="250" />
        </>
      )}

      {/* 📱 Mobile Logs Paragraph */}
      <p
        style={{
          background: "black",
          color: "lime",
          padding: "10px",
          whiteSpace: "pre-line",
          fontSize: "12px",
          marginTop: "20px"
        }}
      >
        {logText}
      </p>
    </>
  );
}

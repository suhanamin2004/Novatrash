import { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:4000");
import * as tf from "@tensorflow/tfjs";
export default function CameraPage() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("Waiting...");
  const [preview, setPreview] = useState(null);
  const [savedUrl, setSavedUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [cameraReady, setCameraReady] = useState(false);

  // Start camera
  useEffect(() => {
    navigator.mediaDevices.getUserMedia({ video: true })
      .then(stream => {
        const video = videoRef.current;
        video.srcObject = stream;

        video.onloadedmetadata = () => {
          video.play();
          setCameraReady(true);
          console.log("🎥 Camera ready");
        };
      })
      .catch(err => console.error("Camera error:", err));
  }, []);
const modelRef = useRef(null);

useEffect(() => {
  async function loadModel() {
    try {
      console.log("⏳ Loading model...");
      const loadedModel = await tf.loadLayersModel("/models/model.json");
      modelRef.current = loadedModel;
      console.log("✅ Model loaded successfully");
    } catch (err) {
      console.error("❌ Model load failed:", err);
    }
  }
  loadModel();
}, []);


  // Listen for MQTT trigger
  useEffect(() => {
    socket.on("bin-trigger", () => {
      console.log("📩 Trigger received");

      if (busy) return;

      setBusy(true);
      setStatus("Capturing...");

      setTimeout(() => {
        captureImage();
        setBusy(false); // reset for next object
      }, 800);
    });

    return () => socket.off("bin-trigger");
  }, [busy]);

  function captureImage() {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    console.log("📸 captureImage called");

    if (!video || !canvas) return;

    if (video.videoWidth === 0 || video.videoHeight === 0) {
      console.log("⏳ video not ready, retrying...");
      setTimeout(captureImage, 300);
      return;
    }

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0);

    const image = canvas.toDataURL("image/jpeg");

    console.log("✅ IMAGE CAPTURED");

    setPreview(image);
    setStatus("Image captured");

    predictImage(canvas);
  }

  async function send(endpoint) {
    try {
      setLoading(true);
      const res = await fetch(`http://localhost:4000/${endpoint}`);
      //console.log(endpoint);
      
     
    } catch (err) {
      console.error(err);
      setStatus("ERROR communicating with server");
    } finally {
      setLoading(false);
    }
  }

function predictImage(canvas) {
  if (!modelRef.current) {
    console.log("❌ Model not loaded yet");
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
prediction.dispose(); // 🔥 IMPORTANT


    const wetScore = scores[0];
    const dryScore = scores[1];

    console.log("🧠 Prediction:", { wet: wetScore, dry: dryScore });

    if (wetScore > dryScore) {
      console.log("🟢 Wet Bin");
      send("servo1/OPEN");
    } else {
      console.log("🔵 Dry Bin");
      send("servo2/OPEN");
    }
  });

  setTimeout(() => {
    setBusy(false);
    setStatus("Waiting for next object...");
  }, 4000);
}



  return (
    <>
      <h1>Smart Dustbin Camera</h1>
      <p>Status: {status}</p>

      <video ref={videoRef} autoPlay playsInline width="400" />
      <canvas ref={canvasRef} hidden />

      {preview && (
        <>
          <h3>Preview</h3>
          <img src={preview} width="300" />
        </>
      )}

      {savedUrl && (
        <>
          <h3>Saved Image</h3>
          <a href={savedUrl} target="_blank" rel="noreferrer">
            Open Image
          </a>
        </>
      )}
    </>
  );
}

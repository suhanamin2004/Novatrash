
import React, { useEffect, useRef, useState } from "react";
import * as tf from "@tensorflow/tfjs";
import { io } from "socket.io-client";

const API_BASE = "http://localhost:3000";
const socket = io(API_BASE);

export default function Predict() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const [status, setStatus] = useState("Waiting for object...");
  const [model, setModel] = useState(null);
  const [busy, setBusy] = useState(false);

  /* -------------------------
     1. Load camera on page load
  --------------------------*/
  useEffect(() => {
    async function openCamera() {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      videoRef.current.srcObject = stream;
    }
    openCamera();
  }, []);

   /*async function send(endpoint) {
    try {
      setLoading(true);
      const res = await fetch(`${API_BASE}/${endpoint}`);
      console.log( await res.text());
      
      const text = await res.text();
      setStatus(text);
    } catch (err) {
      console.error(err);
      setStatus("ERROR communicating with server");
    } finally {
      setLoading(false);
    }
  }*/

  /* -------------------------
     2. Load TensorFlow model once
  --------------------------*/
  useEffect(() => {
    async function loadModel() {
      const loadedModel = await tf.loadLayersModel("/models/model.json");
      setModel(loadedModel);
      setStatus("Model loaded. Waiting...");
    }
    loadModel();
  }, []);

  /* -------------------------
     3. Listen for ultrasonic event
  --------------------------*/
  useEffect(() => {
    socket.on("OBJECT_NEAR", () => {
      if (!busy) {
        captureAndPredict();
      }
    });

    return () => socket.off("OBJECT_NEAR");
  }, [busy, model]);

  /* -------------------------
     4. Capture image + predict
  --------------------------*/
  const captureAndPredict = async () => {
    if (!model) return;

    setBusy(true);
    setStatus("Object detected. Capturing image...");

    // Capture frame from camera
    const ctx = canvasRef.current.getContext("2d");
    ctx.drawImage(videoRef.current, 0, 0, 224, 224);

    // Convert to tensor
    const tensor = tf.browser
      .fromPixels(canvasRef.current)
      .toFloat()
      .div(255.0)
      .expandDims();

    // Predict
    const prediction = model.predict(tensor);
    const [wet, dry] = prediction.dataSync();

    // Decide bin
     if (wetScore > dryScore) {
        console.log("WetBin");
        
       // send("servo1/OPEN");
       
      } else {
      // send("servo2/OPEN")
        console.log("DryBin");
      }

    // Cooldown to avoid repeat triggers
    setTimeout(() => {
      setBusy(false);
      setStatus("Waiting for next object...");
    }, 4000);
  };

  /* -------------------------
     UI
  --------------------------*/
  return (
    <div style={{ textAlign: "center", marginTop: 30 }}>
      <h2>Smart Bin Camera</h2>
      <p>{status}</p>

      <video
        ref={videoRef}
        autoPlay
        width="224"
        height="224"
        style={{ border: "2px solid black" }}
      />

      <canvas
        ref={canvasRef}
        width="224"
        height="224"
        style={{ display: "none" }}
      />
      
    </div>
  );
}


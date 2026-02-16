import axios from "axios";

const api = axios.create({
  //baseURL: "https://9b1tg2zl-4000.inc1.devtunnels.ms/",
  baseURL: "http://localhost:4000/",
});

export default api;

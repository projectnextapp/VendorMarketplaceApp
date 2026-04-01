import axios from "axios";

const API = axios.create({
  baseURL: "http://10.94.75.151:8000",
  headers: {
    "Content-Type": "application/json",
  },
});

export default API;

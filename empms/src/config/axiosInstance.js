
import axios from "axios";

const instanceApi = axios.create({
  baseURL: "https://empms.onrender.com",
  timeout: 5000,
  headers: {
    "Content-Type": "application/json",
  },
});

export default instanceApi;

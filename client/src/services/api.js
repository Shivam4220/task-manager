import axios from "axios";

const API = axios.create({
  baseURL: "https://task-manager-backend-fjw7.onrender.com/api",
});

export default API;

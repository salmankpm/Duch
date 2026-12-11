import axios from "axios";

const isDevelopment = import.meta.env.MODE === "development";
const baseURL = isDevelopment ? "http://localhost:2000/api/" : "/api/";

const API = axios.create({
  baseURL,
});

export default API;
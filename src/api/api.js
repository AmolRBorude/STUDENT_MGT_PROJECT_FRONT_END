import axios from "axios";

// backend runs on 8080 by default (see application.properties)
const api = axios.create({
  baseURL: "http://localhost:8080/api",
});

export default api;

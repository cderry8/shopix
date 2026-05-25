import axios from "axios";
import { getApiBase } from "@/lib/api";

const api = axios.create({
  baseURL: getApiBase(),
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;

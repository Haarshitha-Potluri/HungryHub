import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8081/api"
});

export const deleteAllOrders = async () => {
  return await fetch("http://localhost:8081/api/orders", {
    method: "DELETE"
  });
};
export default API;
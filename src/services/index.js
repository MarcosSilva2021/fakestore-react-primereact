import axios from "axios";

// consome da Fake Store
export const API = axios.create({
    baseURL: "https://fakestoreapi.com"
});

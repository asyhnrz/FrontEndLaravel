import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api", // sesuaikan Laravel API
  headers:{
    "Content-Type":"application/json",
    "Accept":"application/json"
  }
});

// token kalau ada login sukses
api.interceptors.request.use((config)=>{
 const token = localStorage.getItem("token");

 if(token){
   config.headers.Authorization=`Bearer ${token}`;
 }

 return config;
});

export default api;
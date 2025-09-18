import axios,{InternalAxiosRequestConfig} from "axios";

const axiosInstance = axios.create({
  baseURL:import.meta.env.VITE_API_BASE_URL
});

axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem("token");
    if (token && !config.url?.includes("/signin") && !config.url?.includes("/signup")) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);



export default axiosInstance;
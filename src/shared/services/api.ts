import axios, {AxiosError, type AxiosInstance} from "axios";

const apiUrl = import.meta.env.VITE_API_URL ?? 'http://localhost:3001'
const apiTimeOut = import.meta.env.VITE_API_TIMEOUT

const api: AxiosInstance = axios.create({
    baseURL: apiUrl,
    headers: {'Content-Type': 'application/json'},
    timeout: apiTimeOut,
    withCredentials: true,
})

api.interceptors.response.use((response) => response, (error: AxiosError) => {
    if (error.response?.status == 401) {
        window.location.replace('/login')
    }

    return Promise.reject(error)
})

export default api
import axios from 'axios';
import { logoutUserThunk } from '../../store/features/user/user.thunk';

const baseURL = import.meta.env.VITE_API_URL;

export const axiosInstance = axios.create({
  baseURL,
  timeout: 5000,
  withCredentials: true,
});

// axiosInstance.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (!error.response?.data?.success) {
//       console.log("From axios instance interceptor")
//       store.dispatch(logoutUserThunk()); 
//     }
//     return Promise.reject(error);
//   }
// ); 
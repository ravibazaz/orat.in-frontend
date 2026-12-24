import axios from "axios";
import { getToken } from "../auth/auth";


export const BASE_URL = process.env.REACT_APP_API_URL;
//export const BASE_URL = 'https://billing.vishnukhad.com/api/';
export const localAxios = axios.create({
    baseURL:BASE_URL,
});

export const privateAxios = axios.create({
    baseURL:BASE_URL
})

privateAxios.interceptors.request.use((config) =>{
        const token = getToken()
        
        if (token) {
            
            //config.headers.common.Authorization=`Bearer ${token}`
            config.headers.Authorization =`Bearer ${token}`

           
        } 
        return config
    },(error) => Promise.reject(error)
);

// Session expired or missing token (e.g. logged in before tokens were required):
// clear the stored login so the user can sign in again.
privateAxios.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error?.response?.status === 401 && localStorage.getItem("user")) {
            localStorage.removeItem("user");
            localStorage.removeItem("cartItems");
            localStorage.removeItem("wishlistItems");
            window.location.assign("/?session=expired");
        }
        return Promise.reject(error);
    }
);
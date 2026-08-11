import axios from "axios";
import SummaryApi, { baseURL } from "../common/summaryapi";


const Axios = axios.create({
    baseURL: baseURL,
    withCredentials: true
})

// Sending access token in the header
Axios.interceptors.request.use(
    async (config) => {
        const accesstoken = localStorage.getItem('accesstoken')


        if (accesstoken) {
            config.headers.Authorization = `Bearer${accesstoken}`
        }

        return config
    },
    (error) => {
        return Promise.reject(error)
    })

// extend the life span of  access token with
// the help refresh


Axios.interceptors.request.use(
    (response) => {
        return response
    },
    async (error) => {
        let originRequest = error.config

        if (error.response.status == 401 && !originRequest.retry) {
            originRequest.retry = true

            const refreshToken = localStorage.getItem('refreshtoken')

            if (refreshToken) {

            }
        }
    }
)

const refreshAccessToken = async (refreshToken) => {
    try {
        const response = await Axios({
            ...SummaryApi.refereshToken,
            headers: {
                Authorization: `Bearer ${refereshToken}`
            }
        })

        console.log(response)
    }
    catch (error) {
        console.log(error)
    }
}
 export default Axios
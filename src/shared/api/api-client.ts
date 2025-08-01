import { ACCESS_TOKEN_KEY } from '@/shared/constants/local-storage'
import { localStorageService } from '@/shared/lib/local-storage'
import axios, { type AxiosInstance } from 'axios'
import type { JwtToken } from '@/shared/types/jwt-token'

export const api: AxiosInstance = axios.create({
	baseURL: import.meta.env.VITE_API_URL,
})

api.interceptors.request.use(config => {
	const accessToken = localStorageService.get<JwtToken | null>(ACCESS_TOKEN_KEY, null)?.token

	if (accessToken) {
		config.headers.Authorization = `Bearer ${accessToken}`
	}
	return config
})

api.interceptors.response.use(
	response => response,
	error => {
		// if (error instanceof AxiosError && error.response?.status === 401) {
		// 	localStorageService.remove(ACCESS_TOKEN_KEY)
		// 	re
		// }

		return Promise.reject(error)
	}
)

import { AuthContext } from '@/app/providers/auth-provider/auth-context'
import { ACCESS_TOKEN_KEY } from '@/shared/constants/local-storage'
import { localStorageService } from '@/shared/lib/local-storage'
import type { JwtToken } from '@/shared/types/jwt-token'
import React from 'react'

export const AuthProvider = ({ children }: { children?: React.ReactNode }) => {
	const [token, setToken_] = React.useState<JwtToken | null>(localStorageService.get(ACCESS_TOKEN_KEY, null))
	const isAuth = !!token

	const setToken = (newToken: JwtToken | null) => {
		setToken_(newToken)
		if (newToken) {
			localStorageService.set(ACCESS_TOKEN_KEY, newToken)
		} else {
			localStorageService.remove(ACCESS_TOKEN_KEY)
		}
	}

	return <AuthContext.Provider value={{ isAuth, token, setToken }}>{children}</AuthContext.Provider>
}

import type { JwtToken } from '@/shared/types/jwt-token'
import React from 'react'

type AuthContextType = {
	setToken: (token: JwtToken) => void
	token: JwtToken | null
	isAuth: boolean
}

export const AuthContext = React.createContext<AuthContextType | null>(null)

import { AuthContext } from '@/app/providers/auth-provider/auth-context'
import React from 'react'

export const useAuth = () => {
	const context = React.useContext(AuthContext)
	if (!context) {
		throw new Error('useAuth must be used within a AuthProvider')
	}
	return context
}

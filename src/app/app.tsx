import { AuthProvider } from '@/app/providers/auth-provider/auth-provider'
import { AppRouter } from '@/app/router/router.config'

function App() {
	return (
		<AuthProvider>
			<AppRouter />
		</AuthProvider>
	)
}

export default App

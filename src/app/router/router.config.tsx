import { useAuth } from '@/app/providers/auth-provider/use-auth'
import { privateRoutes, publicRoutes } from '@/app/router/routes'
import { MainLayout } from '@/layout/main-layout'
import { ROUTES } from '@/shared/constants/routes'
import { createBrowserRouter, Navigate, Outlet, RouterProvider } from 'react-router'

const PrivateRoutes = () => {
	const { isAuth } = useAuth()

	return isAuth ? <Outlet /> : <Navigate to={ROUTES.LOGIN} replace />
}

const router = createBrowserRouter([
	{
		children: [
			{
				children: privateRoutes,
				element: <PrivateRoutes />,
			},
			{
				index: true,
				element: <Navigate to={ROUTES.MATERIALS} />,
			},
			...publicRoutes,
		],
		element: <MainLayout />,
		path: ROUTES.HOME,
	},
])

export const AppRouter = () => {
	return <RouterProvider router={router} />
}

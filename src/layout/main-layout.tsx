import { Outlet } from 'react-router'

export const MainLayout = () => {
	return (
		<div style={{ padding: '1rem' }}>
			<Outlet />
		</div>
	)
}

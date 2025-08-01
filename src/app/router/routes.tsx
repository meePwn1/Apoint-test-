import { LoginPage } from '@/pages/login'
import { MaterialsPage } from '@/pages/materials'
import { ROUTES } from '@/shared/constants/routes'
import type { RouteObject } from 'react-router'

export const publicRoutes: RouteObject[] = [{ path: ROUTES.LOGIN, element: <LoginPage /> }]

export const privateRoutes: RouteObject[] = [{ path: ROUTES.MATERIALS, element: <MaterialsPage /> }]

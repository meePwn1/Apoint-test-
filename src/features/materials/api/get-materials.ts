import type { MaterialsParams, MaterialsResponse } from '@/features/materials/api/types'
import { api } from '@/shared/api/api-client'

export const getMaterialsUrl = '/reports/reports/materials'
export const getMaterials = (params?: MaterialsParams) => api.get<MaterialsResponse[]>(getMaterialsUrl, { params })

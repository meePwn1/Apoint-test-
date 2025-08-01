import { MaterialsTable } from '@/features/materials'
import { getMaterials, type MaterialsResponse } from '@/features/materials/api'
import { columns } from '@/features/materials/helpers'
import { useEffect, useState } from 'react'

export const MaterialsPage = () => {
	const [materials, setMaterials] = useState<MaterialsResponse[]>([])
	const [isLoading, setIsLoading] = useState(false)

	const fetchMaterials = async () => {
		setIsLoading(true)
		try {
			const res = await getMaterials({ sort: 'name', start: new Date('2025.07.01'), end: new Date('2025.07.31') })
			setMaterials(res.data)
		} catch (error) {
			console.error(error)
		} finally {
			setIsLoading(false)
		}
	}

	useEffect(() => {
		fetchMaterials()
	}, [])

	if (isLoading) {
		return <div>Loading data...</div>
	}

	return (
		<div>
			<MaterialsTable columns={columns} data={materials} />
		</div>
	)
}

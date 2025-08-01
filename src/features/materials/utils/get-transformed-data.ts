import type { MaterialsResponse } from '@/features/materials/api'
import type { ExpandedItem } from '@/features/materials/helpers'

export const getTransformedData = (flatData: MaterialsResponse[], groupFields: string[]): ExpandedItem[] => {
	const buildHierarchy = (data: MaterialsResponse[], fields: string[], currentDepth = 0): ExpandedItem[] => {
		if (currentDepth >= fields.length) {
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			return data as any
		}

		const currentField = fields[currentDepth]
		const grouped: Record<string, MaterialsResponse[]> = {}

		data.forEach(item => {
			const rawValue = item[currentField as keyof MaterialsResponse]
			const key = rawValue === null || rawValue === undefined ? 'Другие' : String(rawValue)
			if (!grouped[key]) {
				grouped[key] = []
			}
			grouped[key].push(item)
		})

		return Object.entries(grouped).map(([groupName, items]) => {
			const isLastLevel = currentDepth === fields.length - 1

			if (isLastLevel) {
				return {
					id: `${groupName}-${currentDepth}`,
					name: groupName,
					type: 'item' as const,
					children: items.map(item => ({
						...item,
						id: item.material_id.toString(),
						name: item.name,
						type: 'leaf' as const,
					})),
				}
			} else {
				const children = buildHierarchy(items, fields, currentDepth + 1)
				return {
					id: `${groupName}-${currentDepth}`,
					name: groupName,
					type: currentDepth === 0 ? 'parent' : 'category',
					children,
				}
			}
		})
	}

	return buildHierarchy(flatData, groupFields)
}

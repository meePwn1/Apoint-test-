import type { ExpandedItem } from '@/features/materials/helpers'

export const calculateExpandableGroupTotals = (item: ExpandedItem, sumFields: string[]): Record<string, number> => {
	if (!item.children) {
		const totals: Record<string, number> = {}
		sumFields.forEach(field => {
			totals[field] = (item[field] as number) || 0
		})
		return totals
	}

	const totals: Record<string, number> = {}
	sumFields.forEach(field => {
		totals[field] = 0
	})

	const calculate = (children: ExpandedItem[]): void => {
		children.forEach(child => {
			if (child.children) {
				calculate(child.children)
			} else {
				sumFields.forEach(field => {
					totals[field] += (child[field] as number) || 0
				})
			}
		})
	}

	calculate(item.children)
	return totals
}

import type { ExpandedItem } from '@/features/materials/helpers'

export const calculateTotals = (items: ExpandedItem[], sumFields: string[]): Record<string, number> => {
	const totals: Record<string, number> = {}
	sumFields.forEach(field => {
		totals[field] = 0
	})

	const calculate = (items: ExpandedItem[]): void => {
		items.forEach(item => {
			if (item.children) {
				calculate(item.children)
			} else {
				sumFields.forEach(field => {
					totals[field] += (item[field] as number) || 0
				})
			}
		})
	}

	calculate(items)
	return totals
}

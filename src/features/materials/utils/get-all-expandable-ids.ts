import type { ExpandedItem } from '@/features/materials/helpers'

export const getAllExpandableIds = (items: ExpandedItem[]): string[] => {
	const ids: string[] = []
	const traverse = (items: ExpandedItem[]): void => {
		items.forEach(item => {
			if (item.children) {
				ids.push(item.id)
				traverse(item.children)
			}
		})
	}
	traverse(items)
	return ids
}

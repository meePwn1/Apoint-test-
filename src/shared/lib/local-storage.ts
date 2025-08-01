export const localStorageService = {
	get: <T>(key: string, defaultState: T): T => {
		let state = defaultState
		const stateAsString = localStorage.getItem(key)
		if (stateAsString !== null) state = JSON.parse(stateAsString) as T
		return state
	},
	set: <T>(key: string, state: T) => {
		const stateAsString = JSON.stringify(state)
		localStorage.setItem(key, stateAsString)
	},
	remove: (key: string) => {
		localStorage.removeItem(key)
	},
}

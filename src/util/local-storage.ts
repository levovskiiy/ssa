export const LocalStorage = {
  get<T>(key: string): T | null {
    const value = localStorage.getItem(key)
    if (!value) {
      return null
    }

    return JSON.parse(value)
  },
  put<T>(key: string, value: T) {
    const oldValue = localStorage.getItem(key)
    const newValue = JSON.stringify(value)

    if (oldValue !== newValue) {
      localStorage.setItem(key, newValue)
    }
  },
}

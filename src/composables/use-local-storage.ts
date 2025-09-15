import { onBeforeMount, ref, watch } from 'vue'

export function useLocalStorage<TValue>(key: string, initial: TValue) {
  const data = ref<TValue>(initial)

  function read() {
    const raw = localStorage.getItem(key)
    if (raw == null) {
      return initial
    }

    return JSON.parse(raw)
  }

  function write(value: TValue) {
    const oldValue = localStorage.getItem(key)
    const newValue = JSON.stringify(value)

    if (oldValue !== newValue) {
      localStorage.setItem(key, newValue)
    }
  }

  onBeforeMount(() => {
    data.value = read()
  })

  watch(data, (newData) => write(newData), {
    deep: true,
  })

  return data
}

import { defineStore } from 'pinia'
import { type AccountModel } from './account'
import { ref } from 'vue'
import { LocalStorage } from '@/util/local-storage'

export const useAccountStore = defineStore('accounts', () => {
  const accounts = ref<AccountModel[]>(LocalStorage.get('accounts') ?? [])

  function save(): void {
    LocalStorage.put('accounts', accounts.value)
  }

  function put(value: AccountModel): void {
    accounts.value.push(value)
  }

  function remove(id: string): void {
    accounts.value = accounts.value.filter((acc) => acc.id !== id)
    save()
  }

  function updateOrPut(value: AccountModel): void {
    const found = accounts.value.find((acc) => acc.id === value.id)
    if (found) {
      Object.assign(found, value)
    } else {
      put(value)
    }

    save()
  }

  return {
    accounts,
    save,
    remove,
    put,
    updateOrPut,
  }
})

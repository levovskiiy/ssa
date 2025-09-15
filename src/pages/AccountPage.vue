<script setup lang="ts">
import { useAccountStore, createAccountModel } from '@/modules/account'
import AccountTable from './AccountTable.vue'

const accountStore = useAccountStore()

function addTempAccount() {
  accountStore.put(createAccountModel())
}
</script>

<template>
  <main class="min-h-screen p-5 flex flex-col gap-5">
    <div class="flex gap-2 items-center">
      <div>Создать аккаунт</div>
      <UButton icon="i-lucide-plus" variant="soft" @click="addTempAccount" />
    </div>
    <USeparator />
    <AccountTable />
  </main>
</template>

<script setup lang="ts">
import { useAccountStore, AccountForm } from '@/modules/account'

const store = useAccountStore()
</script>

<template>
  <div class="flex flex-col gap-4">
    <div class="grid grid-cols-[repeat(4,_1fr)_32px]">
      <div>Метки</div>
      <div>Тип записи</div>
      <div>Логин</div>
      <div>Пароль</div>
      <div></div>
    </div>
    <AccountForm
      v-for="acc in store.accounts"
      :key="acc.id"
      :account="acc"
      @update="store.updateOrPut($event)"
      @remove="store.remove($event)"
    />
  </div>
</template>

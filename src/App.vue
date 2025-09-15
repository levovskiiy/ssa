<script setup lang="ts">
import AccountPage from './pages/AccountPage.vue'
</script>

<template>
  <UApp>
    <AccountPage />
  </UApp>
</template>

<style scoped lang="scss">
.accounts {
  padding: 20px;
  min-height: 100vh;
  display: flex;
  flex-flow: column nowrap;

  .header {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .content {
    display: flex;
    flex-flow: column nowrap;
    gap: 20px;

    .form-header {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
    }
  }
}
</style>

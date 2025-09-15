import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { all } from '@vee-validate/rules'
import { defineRule } from 'vee-validate'
import ui from '@nuxt/ui/vue-plugin'
import App from './App.vue'

import './global.css'

const app = createApp(App)

app.use(createPinia())
app.use(ui)

Object.entries(all).forEach(([name, rule]) => {
  defineRule(name, rule)
})

app.mount('#app')

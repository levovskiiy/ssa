<script setup lang="ts">
import { computed, watch } from 'vue'
import { AccountType, mapMarksToList, mapMarksToString, type AccountModel } from './account'
import { useForm } from 'vee-validate'
import { max, required } from '@vee-validate/rules'

const props = defineProps<{
  account: AccountModel
}>()

const emit = defineEmits<{
  update: [model: AccountModel]
  remove: [id: string]
}>()

const form = useForm({
  validationSchema: {
    login: (value: string) => required(value) && max(value, { length: 100 }),
    password: (value: string) => {
      if (form.values.type === AccountType.Ldap) {
        return true
      }

      return required(value) && max(value, { length: 100 })
    },
    type: required,
    marks: (v: string) => max(v, { length: 50 }),
  },
  initialValues: {
    ...props.account,
    marks: mapMarksToString(props.account.marks),
  },
})

const [loginValue, loginAttrs] = form.defineField('login', {
  validateOnBlur: true,
  validateOnChange: false,
  validateOnInput: false,
  validateOnModelUpdate: false,
})
const [marksValue, marksAttrs] = form.defineField('marks', {
  validateOnBlur: true,
  validateOnChange: false,
  validateOnInput: false,
  validateOnModelUpdate: false,
})
const [passwordValue, passwordAttrs] = form.defineField('password', {
  validateOnBlur: true,
  validateOnChange: false,
  validateOnInput: false,
  validateOnModelUpdate: false,
})

const [typeValue, typeAttrs] = form.defineField('type')

const isLdap = computed(() => typeValue.value === AccountType.Ldap)

const accountTypeSelectOptions: { title: string; value: AccountType }[] = [
  { title: 'Локальная', value: AccountType.Local },
  { title: 'LDAP', value: AccountType.Ldap },
]

const submit = form.handleSubmit((values) => {
  emit('update', { ...values, id: props.account.id, marks: mapMarksToList(values.marks) })
})

watch(
  () => form.values,
  () => {
    if (!form.meta.value.valid) {
      return
    }

    submit()
  },
  {
    deep: true,
  },
)

watch(typeValue, (type: AccountType) => {
  if (type === AccountType.Ldap) {
    passwordValue.value = null
  }
})
</script>

<template>
  <div class="grid grid-cols-[repeat(4,_1fr)_32px] gap-4">
    <UInput
      v-model="marksValue"
      v-bind="marksAttrs"
      :highlight="!!form.errors.value.marks"
      :color="form.errors.value.marks ? 'error' : 'primary'"
      name="marks"
      size="lg"
    />
    <USelect
      v-model="typeValue"
      v-bind="typeAttrs"
      :items="accountTypeSelectOptions"
      size="lg"
      name="type"
      value-key="value"
      label-key="title"
    />
    <UInput
      v-model="loginValue"
      v-bind="loginAttrs"
      placeholder="Логин"
      name="login"
      size="lg"
      :highlight="!!form.errors.value.login"
      :color="form.errors.value.login ? 'error' : 'primary'"
      :class="{
        'col-span-2': isLdap,
      }"
    />
    <UInput
      v-if="!isLdap"
      v-model="passwordValue"
      v-bind="passwordAttrs"
      size="lg"
      :color="form.errors.value.password ? 'error' : 'primary'"
      :highlight="!!form.errors.value.password"
      name="password"
      placheholder="Пароль"
    >
      <template #trailing></template>
    </UInput>
    <UButton
      icon="i-lucide-trash"
      variant="subtle"
      color="error"
      @click="emit('remove', props.account.id)"
    />
  </div>
</template>

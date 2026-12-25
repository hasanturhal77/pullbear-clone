<script setup lang="ts">
const email = ref('')
const { success } = useToast()
const submit = () => {
  if (!email.value.trim()) return
  success('Bültenimize abone oldunuz!')
  email.value = ''
}
</script>

<template>
  <form class="flex gap-2" @submit.prevent="submit">
    <BaseInput v-model="email" type="email" placeholder="E-posta adresiniz" />
    <BaseButton type="submit" size="sm">Abone Ol</BaseButton>
  </form>
</template>
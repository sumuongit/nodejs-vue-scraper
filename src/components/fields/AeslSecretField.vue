<script setup lang="ts">
import IconEye from '~icons/aes-light-security/eye'
import IconEyeClosed from '~icons/aes-light-security/eye-closed'
import { ref } from 'vue'

// button show hide logic
const show = ref<boolean>(false)

// 2 way value binding
const model = defineModel({ required: true, default: '' })
</script>

<template>
  <v-text-field
    v-model="model"
    :append-inner-icon="show ? IconEye : IconEyeClosed"
    :type="show ? 'text' : 'password'"
    @click:append-inner="show = !show"
  />
</template>

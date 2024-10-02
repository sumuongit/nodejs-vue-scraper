<template>
  <v-main class="d-flex flex-column justify-start">
    <v-sheet color="transparent" :rounded="false" width="100%" class="pa-5">
      <div class="w-100 d-flex flex-column justify-start ga-5">
        <slot />
      </div>
    </v-sheet>
  </v-main>
</template>

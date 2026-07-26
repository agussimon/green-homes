<script setup>
import AppNavbar from '@/layouts/AppNavbar.vue'
import AppFooter from '@/layouts/AppFooter.vue'
</script>

<template>
  <div class="app-container">
    <AppNavbar class="py-3 px-5" />
    <div>
      <div class="mt-16">
        <router-view />
      </div>
      <AppFooter />
    </div>
  </div>
</template>

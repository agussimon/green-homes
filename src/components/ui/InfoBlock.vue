<script setup>
defineProps({
  title: String,
  tag: {
    type: String,
    default: 'h1',
  },
  text: String,
  buttonText: String,
  link: String,
})
</script>

<template>
  <div
    class="flex flex-col gap-5 md:gap-4 px-12 md:px-24 text-center md:text-start"
  >
    <component
      :is="tag"
      class="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
    >
      {{ title }}
    </component>
    <slot
      name="description"
      class="text-lg text-gray-600 mb-6 leading-relaxed"
    />
    <div class="py-6 text-start">
      <slot name="list" />
    </div>
    <router-link :to="link" class="mx-auto">
      <button
        class="mt-6 bg-green-500 hover:bg-green-600 text-white py-3 px-4 rounded-lg"
      >
        {{ buttonText }}
      </button>
    </router-link>
  </div>
</template>

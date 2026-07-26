<script setup>
defineProps({
  title: String,
  imageSrc: String,
  imageAlt: {
    type: String,
    default: 'Imagen del recurso',
  },
  buttonText: String,
  link: String,
})
</script>

<template>
  <div
    class="grid grid-rows-subgrid row-span-4 flex flex-col gap-10 text-center md:gap-7"
  >
    <h2
      class="flex items-center justify-center text-3xl font-bold text-gray-900"
    >
      {{ title }}
    </h2>
    <img
      :src="imageSrc"
      :alt="imageAlt"
      class="w-full mx-auto aspect-[4/3] rounded-md object-cover"
    />
    <div class="text-lg text-gray-600">
      <slot name="description" />
    </div>
    <component
      :is="link && link.startsWith('http') ? 'a' : 'router-link'"
      :href="link && link.startsWith('http') ? link : undefined"
      :to="link && !link.startsWith('http') ? link : undefined"
      :target="link && link.startsWith('http') ? '_blank' : undefined"
      :rel="
        link && link.startsWith('http')
          ? 'noopener noreferrer'
          : undefined
      "
      class="mx-auto pt-2"
    >
      <!--:to="link" Up-->
      <button
        class="bg-green-500 hover:bg-green-600 text-white py-3 px-4 rounded-lg"
      >
        {{ buttonText }}
      </button>
    </component>
  </div>
</template>

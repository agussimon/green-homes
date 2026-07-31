<script setup>
import { computed, onMounted, ref } from 'vue'
import ProductList from '@/components/ui/ProductList.vue'
import { useProducts } from '@/composable/useProducts'

const searchQuery = ref('')
const showDropdown = ref(false)

const { products, loading, error, fetchProducts } = useProducts()

onMounted(() => {
  fetchProducts()
})

const suggestions = computed(() => {
  const search = searchQuery.value.trim().toLowerCase()

  return products.value
    .map((product) => ({
      title: product.title?.rendered ?? '',
      sku: product.meta?.sku ?? '',
    }))
    .filter((item) => item.title || item.sku)
    .filter((item) => {
      if (!search) return true
      return [item.title, item.sku]
        .join(' ')
        .toLowerCase()
        .includes(search)
    })
})

function selectSuggestion(item) {
  searchQuery.value = item.title
  showDropdown.value = false
}

function toggleDropdown() {
  showDropdown.value = !showDropdown.value
}
</script>

<template>
  <div>
    <section
      class="relative overflow-visible bg-slate-950 bg-[url('https://images.unsplash.com/photo-1557682250-6b7a53a33b29?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center text-white"
    >
      <div class="absolute inset-0 bg-slate-300"></div>
      <div
        class="relative mx-auto flex min-h-[320px] max-w-6xl flex-col items-center justify-center px-6 py-30 text-center"
      >
        <h1
          class="max-w-3xl text-3xl font-semibold leading-tight sm:text-3xl md:text-4xl"
        >
          Encuentre productos sustentables verificados para la
          construcción de edificios
        </h1>

        <div class="mt-10 w-full max-w-3xl">
          <div class="relative w-full overflow-visible">
            <div
              class="flex h-16 overflow-hidden rounded-3xl border border-white/20 bg-white text-slate-900 shadow-xl shadow-slate-950/20"
            >
              <input
                v-model="searchQuery"
                type="search"
                placeholder="¿Qué clase de producto estás buscando?"
                class="flex-1 border-none bg-transparent px-6 text-base placeholder:text-slate-500 focus:outline-none focus:ring-0"
              />
              <button
                type="button"
                @click="toggleDropdown"
                class="flex h-full items-center justify-center bg-slate-900 px-6 text-white transition hover:bg-slate-800"
              >
                <span class="sr-only">Buscar</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fill-rule="evenodd"
                    d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.06z"
                    clip-rule="evenodd"
                  />
                </svg>
              </button>
            </div>

            <div
              v-if="showDropdown && suggestions.length"
              class="absolute inset-x-0 top-full z-20 mt-2 max-h-72 overflow-auto rounded-3xl border border-slate-200 bg-white text-slate-900 shadow-md shadow-slate-900/10"
            >
              <ul>
                <li
                  v-for="item in suggestions"
                  :key="item.title + item.sku"
                >
                  <button
                    type="button"
                    @mousedown.prevent="selectSuggestion(item)"
                    class="w-full px-6 py-3 text-left text-sm hover:bg-slate-100"
                  >
                    <div class="font-semibold text-slate-900">
                      {{ item.title }}
                    </div>
                    <div class="text-xs text-slate-500">
                      SKU: {{ item.sku }}
                    </div>
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <div class="px-4 py-8 mx-auto max-w-7xl">
      <ProductList
        :products="products"
        :search-query="searchQuery"
        :loading="loading"
        :error="error"
      />
    </div>
  </div>
</template>

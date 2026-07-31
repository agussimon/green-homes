<script setup>
import { computed } from 'vue'

const props = defineProps({
  products: {
    type: Array,
    default: () => [],
  },
  searchQuery: {
    type: String,
    default: '',
  },
  loading: {
    type: Boolean,
    default: false,
  },
  error: {
    type: String,
    default: null,
  },
})

const filteredProducts = computed(() => {
  const search = props.searchQuery.trim().toLowerCase()
  if (!search) return props.products

  return props.products.filter((product) => {
    const title = product.title?.rendered?.toLowerCase() ?? ''
    const fabricante = product.meta?.fabricante?.toLowerCase() ?? ''
    const leed = product.meta?.leed?.toLowerCase() ?? ''
    const well = product.meta?.well?.toLowerCase() ?? ''
    const categories =
      product._embedded?.['wp:term']?.[0]
        ?.map((t) => t.name.toLowerCase())
        .join(' ') ?? ''

    return [title, fabricante, leed, well, categories].some((value) =>
      value.includes(search)
    )
  })
})
</script>

<template>
  <div>
    <p v-if="loading">Loading products...</p>
    <p v-else-if="error">Error: {{ error }}</p>

    <div v-else class="product-grid">
      <div
        v-for="product in filteredProducts"
        :key="product.id"
        class="product-card"
      >
        <h3 v-html="product.title.rendered"></h3>
        <p>
          <strong>Fabricante:</strong>
          {{ product.meta?.fabricante ?? 'Poner fabricante' }}
        </p>
        <p>
          <strong>Categoría:</strong>
          {{
            product._embedded?.['wp:term']?.[0]
              ?.map((t) => t.name)
              .join(', ') || '—'
          }}
        </p>
        <p>
          <strong>Estándar LEED:</strong>
          {{ product.meta?.leed ?? 'Poner LEED' }}
        </p>
        <p>
          <strong>Estándar WELL:</strong>
          {{ product.meta?.well ?? 'Poner WELL' }}
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 16px;
}
.product-card {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 16px;
}
</style>

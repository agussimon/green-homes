import { ref } from 'vue'

export function useProducts() {
  const products = ref([])
  const loading = ref(false)
  const error = ref(null)

  async function fetchProducts() {
    loading.value = true
    error.value = null
    try {
      const res = await fetch('/wp-json/wp/v2/product?_embed')
      if (!res.ok) throw new Error('Failed to fetch products')
      products.value = await res.json()
    } catch (err) {
      error.value = err.message
    } finally {
      loading.value = false
    }
  }

  return { products, loading, error, fetchProducts }
}

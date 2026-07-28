export async function fetchPosts() {
  const response = await fetch('/wp-json/wp/v2/posts')

  if (!response.ok) {
    throw new Error(
      `WordPress request failed with status ${response.status}`
    )
  }

  return response.json()
}

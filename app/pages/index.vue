<template>
  <div class="container mx-auto px-4">
    <h2 class="text-lg font-bold">ブログ記事</h2>
    <div v-for="(post, index) in posts" :key="index" class="grid grid-cols-3">
      <div>
        <a :href="`/blog/${post.id}/`">
          {{ post.title }}
        </a>
      </div>
    </div>
  </div>
</template>

<script setup>
const config = useRuntimeConfig()

const { data: posts } = await useAsyncData('posts', async () => {
  const { apiUrl, siteId } = config.public
  if (!apiUrl || !siteId) {
    return []
  }

  try {
    const result = await $fetch(`${apiUrl}${siteId}/entries`, {
      credentials: 'include',
    })
    return result?.items ?? []
  } catch {
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
    })
  }
})
</script>

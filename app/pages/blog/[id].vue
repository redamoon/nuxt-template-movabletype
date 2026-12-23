<template>
  <div v-if="post" class="container mx-auto px-4">
    <h2 class="text-lg font-bold">{{ post.title }}</h2>
    <!-- eslint-disable-next-line vue/no-v-html -->
    <div class="body" v-html="post.body"></div>
    <!-- eslint-disable-next-line vue/no-v-html -->
    <div v-html="post.customFields?.[2]?.value"></div>
  </div>
</template>

<script setup>
const config = useRuntimeConfig()
const route = useRoute()

const { data: post } = await useAsyncData(
  () => `post-${route.params.id}`,
  async () => {
    const { apiUrl, siteId } = config.public
    if (!apiUrl || !siteId) {
      throw createError({
        statusCode: 404,
        statusMessage: 'Not Found',
      })
    }

    try {
      return await $fetch(`${apiUrl}${siteId}/entries/${route.params.id}`, {
        credentials: 'include',
      })
    } catch {
      throw createError({
        statusCode: 404,
        statusMessage: 'Not Found',
      })
    }
  },
)
</script>

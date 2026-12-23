// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'
import prettier from 'eslint-plugin-prettier/recommended'

export default withNuxt(prettier, {
  rules: {
    'vue/multi-word-component-names': 'off',
  },
})

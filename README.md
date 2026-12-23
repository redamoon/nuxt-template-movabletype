# nuxt-template-movabletype

Nuxt 4 + Tailwind CSS 4 template for the Movable Type Data API.

Requires **Node.js 22.22.3+** (or 24.15+).

## env file

```dotenv
API_URL=https://MY_DOMAIN/MT_INSTALL_PATH/mt-data-api.cgi/v4/sites/
BLOG_ID=1
```

`SITE_ID` is accepted as an alias of `BLOG_ID`. You can also override these with `NUXT_PUBLIC_API_URL` and `NUXT_PUBLIC_SITE_ID`.

## Build Setup

```bash
# install dependencies
$ yarn install

# serve with hot reload at localhost:3000
$ yarn dev

# build for production and launch server
$ yarn build
$ yarn start

# generate static project
$ yarn generate
```

For detailed explanation on how things work, check out [Nuxt docs](https://nuxt.com).

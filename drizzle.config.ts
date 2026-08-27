import { defineConfig } from 'drizzle-kit'


export default defineConfig({
    out: './drizzle',
    schema: './src/db/schema.ts',
    dialect:'sqlite',
    dbCredentials:{
        url: '.wrangler/state/v3/d1/miniflare-D1DatabaseObject/f798dba0591aa85052d517b9cf21441b9f74e67b7c3b763ba479279aed60517c.sqlite'
    }
})
import algoliasearchLite from 'algoliasearch/lite'
import algoliasearch from 'algoliasearch'

const appId = import.meta.env.VITE_ALGOLIA_APP_ID ?? 'SFYLYGRG7S'
const apiKey =
  import.meta.env.VITE_ALGOLIA_API_KEY ?? 'd0ff58d750e15fdd00395e5c0b640b91'
const indexName = import.meta.env.VITE_ALGOLIA_INDEX_NAME ?? 'products_v2'

export const searchClient = algoliasearchLite(appId, apiKey)
const fullClient = algoliasearch(appId, apiKey)
export const productsIndex = fullClient.initIndex(indexName)
export { indexName }



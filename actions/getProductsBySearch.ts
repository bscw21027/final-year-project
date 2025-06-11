import { Product } from "@/types/Product"

export async function getProductsBySearch(query: string, category: string): Promise<Product[]> {
  try {
    const elasticsearchUrl = process.env.NEXT_PUBLIC_ELASTICSEARCH_NODE
    const elasticsearchPassword = process.env.NEXT_PUBLIC_ELASTICSEARCH_PASSWORD

    if (!elasticsearchUrl || !elasticsearchPassword) {
      throw new Error('Elasticsearch configuration missing')
    }

    const categoryFilter = category !== 'all' ? [
      {
        term: {
          "categoryId": category
        }
      }
    ] : []

    const response = await fetch(`${elasticsearchUrl}/products_1/_search`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Basic ${Buffer.from(`elastic:${elasticsearchPassword}`).toString('base64')}`
      },
      body: JSON.stringify({
        query: {
          bool: {
            must: [
              {
                bool: {
                  should: [
                    {
                      multi_match: {
                        query: query,
                        fields: ["name^3", "brand^2", "type", "tags", "description"],
                        fuzziness: "AUTO"
                      }
                    }
                  ]
                }
              },
              ...categoryFilter
            ]
          }
        }
      })
    })

    if (!response.ok) {
      throw new Error('Search request failed')
    }

    const data = await response.json()
    return data.hits.hits.map((hit: any) => ({
      id: hit._id,
      ...hit._source,
      // Ensure the returned data matches your Product type
      category: hit._source.categoryId || 'unknown',
      mainImage: hit._source.images?.[0] || '/default-product-image.jpg',
      price: hit._source.price || 0,
      discountPrice: hit._source.discountPrice || null,
      // Add any other required fields from your Product type
    }))
  } catch (error) {
    console.error('Search error:', error)
    return []
  }
}
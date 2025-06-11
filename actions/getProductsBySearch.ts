import { getCategoryId } from '@/lib/categories'
import { Product } from "@/types/Product"

export async function getProductsBySearch(query: string, category: string): Promise<Product[]> {
  try {
    const elasticsearchUrl = process.env.NEXT_PUBLIC_ELASTICSEARCH_NODE
    const elasticsearchPassword = process.env.NEXT_PUBLIC_ELASTICSEARCH_PASSWORD

    if (!elasticsearchUrl || !elasticsearchPassword) {
      throw new Error('Elasticsearch configuration missing')
    }

    const categoryId = category !== 'all' ? getCategoryId(category) : null

    const body: Record<string, any> = {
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
            }
          ]
        }
      },
      size: 100
    }

    // Add category filter if provided
    if (categoryId) {
      body.query.bool.must.push({
        term: { "categoryId": categoryId }
      })
    }

    const response = await fetch(`${elasticsearchUrl}/products_1/_search`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Basic ${Buffer.from(`elastic:${elasticsearchPassword}`).toString('base64')}`
      },
      body: JSON.stringify(body)
    })

    if (!response.ok) {
      throw new Error('Search request failed')
    }

    const data = await response.json()
    return data.hits.hits.map((hit: any) => ({
      id: hit._id,
      ...hit._source,
      category: category, // Use the category name from the mapping
      mainImage: hit._source.images?.[0] || '/default-product-image.jpg'
    }))
  } catch (error) {
    console.error('Search error:', error)
    return []
  }
}
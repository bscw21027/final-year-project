import { getCategoryId } from '@/lib/categories'
import { Product } from "@/types/Product"

export async function getProductsBySearch(query: string, category: string): Promise<Product[]> {
  try {
    const elasticsearchUrl = process.env.NEXT_PUBLIC_ELASTICSEARCH_NODE
    const elasticsearchPassword = process.env.NEXT_PUBLIC_ELASTICSEARCH_PASSWORD

    if (!elasticsearchUrl || !elasticsearchPassword) {
      throw new Error('Elasticsearch configuration missing')
    }

    const categoryId = category !== 'all' ? await getCategoryId(category) : null
    // console.log('Search query:', query, '| category:', category, '| categoryId:', categoryId)

    const body: Record<string, any> = {
      query: {
        bool: {
          must: [
            {
              bool: {
                should: [
                  {
                    wildcard: {
                      name: {
                        value: `*${query.toLowerCase().split('').join('*')}*`,
                        case_insensitive: true
                      }
                    }
                  },
                  {
                    multi_match: {
                      query: query,
                      fields: ["name^3", "brand^2", "type", "tags", "description"],
                      fuzziness: "AUTO"
                    }
                  }
                ],
                minimum_should_match: 1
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
    // Debug: log the final query body
    // console.log('Elasticsearch query body:', JSON.stringify(body, null, 2));

    // Ensure no double slash in URL
    const url = `${elasticsearchUrl}`.replace(/\/+$/, '') + '/products_1/_search';
    // console.log('Elasticsearch final URL:', url);
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Basic ${Buffer.from(`elastic:${elasticsearchPassword}`).toString('base64')}`
      },
      body: JSON.stringify(body)
    })

    if (!response.ok) {
      const errorText = await response.text();
      // console.error('Elasticsearch error response:', errorText);
      throw new Error('Search request failed')
    }

    const data = await response.json()
    // console.log('Elasticsearch search response:', JSON.stringify(data, null, 2));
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
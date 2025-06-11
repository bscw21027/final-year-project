import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get('q')

  if (!query) {
    return NextResponse.json({ suggestions: [] })
  }

  try {
    const elasticsearchUrl = process.env.NEXT_PUBLIC_ELASTICSEARCH_NODE
    const elasticsearchPassword = process.env.NEXT_PUBLIC_ELASTICSEARCH_PASSWORD

    if (!elasticsearchUrl || !elasticsearchPassword) {
      throw new Error('Elasticsearch configuration missing')
    }

    // Ensure the URL doesn't have double slashes
    const normalizedUrl = elasticsearchUrl.replace(/\/+$/, '')
    const searchUrl = `${normalizedUrl}/products_1/_search`

    const response = await fetch(searchUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Basic ${Buffer.from(`elastic:${elasticsearchPassword}`).toString('base64')}`
      },
      body: JSON.stringify({
        size: 5,
        query: {
          bool: {
            should: [
              {
                multi_match: {
                  query: query.toLowerCase(),
                  fields: ["name^3", "brand^2", "type"],
                  type: "bool_prefix"
                }
              },
              {
                wildcard: {
                  name: {
                    value: `*${query.toLowerCase()}*`,
                    case_insensitive: true
                  }
                }
              }
            ]
          }
        }
      })
    })

    if (!response.ok) {
      const errorData = await response.json()
      console.error('Elasticsearch error:', errorData)
      throw new Error('Elasticsearch request failed')
    }

    const data = await response.json()
    const suggestions = data.hits.hits.map((hit: any) => {
      const source = hit._source
      return `${source.name}${source.brand ? ` (${source.brand})` : ''}`
    })

    return NextResponse.json({ suggestions })
  } catch (error) {
    console.error('Autocomplete error:', error)
    return NextResponse.json(
      { suggestions: [], error: 'Failed to fetch suggestions' },
      { status: 500 }
    )
  }
}
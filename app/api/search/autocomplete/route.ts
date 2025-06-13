import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get('q')
  const categoryId = searchParams.get('categoryId')

  if (!query) {
    return NextResponse.json({ suggestions: [] })
  }

  try {
    const elasticsearchUrl = process.env.NEXT_PUBLIC_ELASTICSEARCH_NODE
    const elasticsearchPassword = process.env.NEXT_PUBLIC_ELASTICSEARCH_PASSWORD

    if (!elasticsearchUrl || !elasticsearchPassword) {
      console.error('Missing Elasticsearch configuration')
      return NextResponse.json(
        { error: 'Server configuration error' },
        { status: 500 }
      )
    }

    // Normalize the URL to prevent double slashes
    const normalizedUrl = elasticsearchUrl.endsWith('/')
      ? elasticsearchUrl.slice(0, -1)
      : elasticsearchUrl
    const searchUrl = `${normalizedUrl}/products_1/_search`

    console.log('Making request to:', searchUrl) // Debug log

    const body: any = {
      size: 5,
      query: {
        bool: {
          must: [
            {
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
                ],
                minimum_should_match: 1
              }
            }
          ]
        }
      }
    }

    // Add category filter if not 'all'
    if (categoryId) {
      body.query.bool.must.push({
        term: { "categoryId": categoryId }
      })
    }

    // console.log('Request body:', JSON.stringify(body, null, 2)) // Debug log

    const response = await fetch(searchUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Basic ${Buffer.from(`elastic:${elasticsearchPassword}`).toString('base64')}`
      },
      body: JSON.stringify(body)
    })

    if (!response.ok) {
      const errorData = await response.text()
      console.error('Elasticsearch error response:', errorData)
      throw new Error(`Elasticsearch request failed with status ${response.status}`)
    }

    const data = await response.json()
    // console.log('Elasticsearch response:', data) // Debug log

    const suggestions = data.hits.hits.map((hit: any) => {
      const source = hit._source
      return {
        name: source.name,
        brand: source.brand || '',
        rating: source.rating || null,
        image: Array.isArray(source.images) && source.images.length > 0 ? source.images[0] : null,
        categoryId: source.categoryId || null,
      }
    })

    return NextResponse.json({ suggestions })
  } catch (error) {
    console.error('Autocomplete error:', error)
    return NextResponse.json(
      {
        suggestions: [],
        error: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}
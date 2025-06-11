import { NextResponse } from 'next/server';

// Define the function to fetch Elasticsearch suggestions
async function fetchElasticsearchSuggestions(esQuery: any) {
  const url = 'https://elasticsearch.umernaeem.com/'; 
  const headers = {
    'Content-Type': 'application/json',
  };

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: headers,
      body: JSON.stringify(esQuery),
    });

    if (!response.ok) {
      throw new Error(`Elasticsearch query failed: ${response.statusText}`);
    }

    const data = await response.json();

    // Extract suggestions from the Elasticsearch response
    const suggestions = data.hits.hits.map((hit: any) => hit._source);

    return suggestions;
  } catch (error) {
    console.error('Error fetching suggestions from Elasticsearch:', error);
    return [];
  }
}

// Define the API route that handles autocomplete requests
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const query = searchParams.get('q'); // Get the query from the URL params

  if (!query) {
    return NextResponse.json({ suggestions: [] });
  }

  // Elasticsearch query to fetch autocomplete suggestions
  const esQuery = {
    query: {
      bool: {
        should: [
          { prefix: { name: query.toLowerCase() } },
          {
            nested: {
              path: 'products',
              query: {
                bool: {
                  should: [
                    { prefix: { 'products.name': query.toLowerCase() } },
                    { prefix: { 'products.brand': query.toLowerCase() } },
                    { prefix: { 'products.type': query.toLowerCase() } },
                  ],
                },
              },
            },
          },
        ],
      },
    },
  };

  // Call the function to fetch suggestions
  const suggestions = await fetchElasticsearchSuggestions(esQuery);

  // Return the suggestions as a JSON response
  return NextResponse.json({ suggestions });
}

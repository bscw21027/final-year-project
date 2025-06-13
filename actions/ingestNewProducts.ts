import { prisma } from "@/lib/prisma";

const ELASTIC_URL = process.env.NEXT_PUBLIC_ELASTICSEARCH_NODE;
const ELASTIC_USERNAME = process.env.NEXT_PUBLIC_ELASTICSEARCH_USERNAME || "elastic";
const ELASTIC_PASSWORD = process.env.NEXT_PUBLIC_ELASTICSEARCH_PASSWORD;

/**
 * Syncs new and deleted products between MongoDB and Elasticsearch.
 * - Ingests new products added after a certain date.
 * - Removes products from Elasticsearch that have been deleted from MongoDB.
 * @param since Date to check for new products after
 * @returns object with counts of ingested and deleted products
 */
export async function syncProductsWithES(since: Date) {
  if (!ELASTIC_URL || !ELASTIC_PASSWORD) {
    throw new Error("Elasticsearch configuration missing");
  }

  // 1. Ingest new products
  const newProducts = await prisma.product.findMany({
    where: { createdAt: { gt: since } },
  });
  console.log(`[Sync] Found ${newProducts.length} new products since`, since);
  let ingested = 0;
  for (const product of newProducts) {
    const url = `${ELASTIC_URL}`.replace(/\/+$/, "") + `/products_1/_doc/${product.id}`;
    const res = await fetch(url, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Basic ${Buffer.from(`${ELASTIC_USERNAME}:${ELASTIC_PASSWORD}`).toString("base64")}`,
      },
      body: JSON.stringify(product),
    });
    if (res.ok) {
      ingested++;
      console.log(`[Sync] Indexed product ${product.id} (${product.name}) successfully.`);
    } else {
      const errorText = await res.text();
      console.error(`[Sync] Failed to index product ${product.id}:`, errorText);
    }
  }

  // 2. Remove deleted products from Elasticsearch
  // Get all product IDs from MongoDB
  const allProducts = await prisma.product.findMany({ select: { id: true } });
  const mongoProductIds = new Set(allProducts.map((p) => p.id));

  // Get all product IDs from Elasticsearch
  const esUrl = `${ELASTIC_URL}`.replace(/\/+$/, "") + `/products_1/_search`;
  const esRes = await fetch(esUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Basic ${Buffer.from(`${ELASTIC_USERNAME}:${ELASTIC_PASSWORD}`).toString("base64")}`,
    },
    body: JSON.stringify({ _source: false, size: 10000, query: { match_all: {} } }),
  });
  let deleted = 0;
  if (esRes.ok) {
    const esData = await esRes.json();
    const esProductIds = esData.hits.hits.map((hit: any) => hit._id);
    for (const esId of esProductIds) {
      if (!mongoProductIds.has(esId)) {
        // Delete from ES
        const delUrl = `${ELASTIC_URL}`.replace(/\/+$/, "") + `/products_1/_doc/${esId}`;
        const delRes = await fetch(delUrl, {
          method: "DELETE",
          headers: {
            Authorization: `Basic ${Buffer.from(`${ELASTIC_USERNAME}:${ELASTIC_PASSWORD}`).toString("base64")}`,
          },
        });
        if (delRes.ok) {
          deleted++;
          console.log(`[Sync] Deleted product ${esId} from Elasticsearch.`);
        } else {
          const errorText = await delRes.text();
          console.error(`[Sync] Failed to delete product ${esId} from Elasticsearch:`, errorText);
        }
      }
    }
  } else {
    const errorText = await esRes.text();
    console.error("[Sync] Failed to fetch products from Elasticsearch:", errorText);
  }

  return { ingested, deleted };
}

import { NextRequest, NextResponse } from "next/server";
import { syncProductsWithES } from "@/actions/ingestNewProducts";

// This API route triggers ingestion of new products into Elasticsearch.
// You can schedule a POST request to this endpoint using a cron service.

export async function POST(req: NextRequest) {
  // Default: ingest products from the last hour
  const since = new Date(Date.now() - 1000 * 60 * 60);
  const count = await syncProductsWithES(since);
  return NextResponse.json({ ingested: count, since });
}

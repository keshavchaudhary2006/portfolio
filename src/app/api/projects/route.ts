import { NextResponse } from "next/server";
import { getPortfolioProjects } from "@/lib/githubProjects";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const forceRefresh = searchParams.get("refresh") === "1";

  const data = await getPortfolioProjects({ forceRefresh });
  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "public, s-maxage=600, stale-while-revalidate=300",
    },
  });
}

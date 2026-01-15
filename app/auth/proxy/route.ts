import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const bffBaseUrl = process.env.BFF_BASE_URL!;

  const res = await fetch(`${bffBaseUrl}/auth/status`, {
    method: "GET",
    credentials: "include",
    headers: {
      cookie: req.headers.get("cookie") ?? "",
    },
  });

  const data = await res.json();

  return NextResponse.json(data);
}

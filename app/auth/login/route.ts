import { NextResponse } from "next/server";

export async function GET() {
  const bffBaseUrl = process.env.BFF_BASE_URL;
  const authUrl = new URL(`${bffBaseUrl}/auth/start`);
  const res = NextResponse.json({ authUrl: authUrl.toString() });

  return res;
}

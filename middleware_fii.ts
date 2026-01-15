// // middleware.ts
// import { NextResponse } from "next/server";
// import type { NextRequest } from "next/server";

// export async function middleware(req: NextRequest) {
//   const bffBaseUrl = process.env.BFF_BASE_URL;

//   const res = await fetch(`${bffBaseUrl}/auth/status`, {
//     method: "GET",
//     credentials: "include",
//     headers: {
//       cookie: req.headers.get("cookie") ?? "",
//     },
//   });

//   const data = await res.json();

//   if (!data.authenticated) {
//     return new NextResponse("Forbidden", { status: 403 });
//   }

//   return NextResponse.next();
// }

// export const config = {
//   matcher: ["/secure/:path*"],
// };

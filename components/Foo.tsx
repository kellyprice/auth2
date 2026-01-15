// import { AutoRefresh } from "./AutoRefresh";
// import { serverFetch } from "@/lib/serverFetch";

export default function Page() {
  // const bffBaseUrl = process.env.BFF_BASE_URL;

  // const data = await serverFetch(`${bffBaseUrl}/auth/status`, {
  //   cache: "no-store",
  // }).then((r) => r.json());

  // console.log("server cookies", cookies());

  return (
    <>
      bff secure page
      {/* <AutoRefresh interval={10000} /> */}
      {/* <pre>{JSON.stringify(data, null, 2)}</pre> */}
    </>
  );
}

import { cookies } from "next/headers";

export default async function Home() {
  const session = (await cookies()).get("session");
  const hasSession = !!session;

  const sessionDetails = session
    ? {
        name: session.name,
        value: session.value,
      }
    : null;

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        {hasSession ? (
          <div className="w-full">
            <h1 className="text-2xl font-semibold">All Logged In!</h1>
            <pre className="mt-4 w-full overflow-auto rounded bg-gray-100 p-4 text-sm dark:bg-zinc-900">
              {JSON.stringify(sessionDetails, null, 2)}
            </pre>
          </div>
        ) : (
          "Not logged in"
        )}
      </main>
    </div>
  );
}

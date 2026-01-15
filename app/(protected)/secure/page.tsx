export default async function Secure() {
  return (
    <div className="flex items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <p className="mt-4 text-gray-600 dark:text-gray-400">
        This is a secure page that requires authentication to access.
      </p>
    </div>
  );
}

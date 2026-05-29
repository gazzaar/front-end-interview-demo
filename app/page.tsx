import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-gray-50">
      <h1 className="text-4xl font-bold mb-2 text-gray-900">
        Rendering Strategies Demo
      </h1>
      <p className="text-gray-600 mb-10 text-lg">
        Explore the differences between SSG, SSR, and ISR
      </p>

      <div className="grid gap-6 w-full max-w-md">
        <Link
          href="/ssg"
          className="block p-6 bg-white rounded-xl shadow hover:shadow-md transition border-l-4 border-blue-500"
        >
          <h2 className="text-xl font-semibold text-blue-600">SSG</h2>
          <p className="text-gray-500 mt-1">Static Site Generation</p>
          <p className="text-sm text-gray-400 mt-2">
            Built at compile time, served from CDN
          </p>
        </Link>

        <Link
          href="/ssr"
          className="block p-6 bg-white rounded-xl shadow hover:shadow-md transition border-l-4 border-green-500"
        >
          <h2 className="text-xl font-semibold text-green-600">SSR</h2>
          <p className="text-gray-500 mt-1">Server-Side Rendering</p>
          <p className="text-sm text-gray-400 mt-2">
            Built on every request, always fresh
          </p>
        </Link>

        <Link
          href="/isr"
          className="block p-6 bg-white rounded-xl shadow hover:shadow-md transition border-l-4 border-purple-500"
        >
          <h2 className="text-xl font-semibold text-purple-600">ISR</h2>
          <p className="text-gray-500 mt-1">Incremental Static Regeneration</p>
          <p className="text-sm text-gray-400 mt-2">
            Static but revalidates periodically
          </p>
        </Link>
      </div>
    </main>
  );
}

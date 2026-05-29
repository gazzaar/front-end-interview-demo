import Link from "next/link";

export default async function ISRPage() {
  const time = new Date().toLocaleString();
  const price = (Math.random() * 100 + 50).toFixed(2);
  const change = (Math.random() * 10 - 5).toFixed(2);

  return (
    <main className="min-h-screen p-8 bg-purple-50">
      <Link
        href="/"
        className="text-purple-600 hover:underline mb-6 inline-block"
      >
        &larr; Back to Home
      </Link>

      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-purple-700 mb-2">
          ISR: Incremental Static Regeneration
        </h1>
        <p className="text-purple-500 mb-6">
          This page is static but revalidates every 10 seconds.
        </p>

        <div className="bg-white rounded-xl p-6 shadow mb-6">
          <h2 className="font-semibold text-gray-700 mb-2">Last Regenerated</h2>
          <p className="text-2xl font-mono text-purple-600">{time}</p>
          <p className="text-sm text-gray-400 mt-2">
            Refresh quickly — the timestamp stays the same. Wait 10+ seconds,
            then refresh to see it update.
          </p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow">
          <h2 className="font-semibold text-gray-700 mb-4">
            Stock Price (revalidated every 10s)
          </h2>
          <div className="flex items-baseline gap-4">
            <span className="text-4xl font-mono font-bold text-purple-600">
              ${price}
            </span>
            <span
              className={`text-lg font-mono ${Number(change) >= 0 ? "text-green-500" : "text-red-500"}`}
            >
              {Number(change) >= 0 ? "+" : ""}
              {change}%
            </span>
          </div>
          <p className="text-sm text-gray-400 mt-4">
            The price stays the same for 10 seconds, then updates on the next
            request.
          </p>
        </div>
      </div>
    </main>
  );
}

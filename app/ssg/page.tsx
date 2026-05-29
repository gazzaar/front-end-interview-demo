import Link from "next/link";

if (!globalThis.__ssg_build_time) {
  globalThis.__ssg_build_time = new Date().toLocaleString();
}

const PRODUCTS = [
  { id: 1, name: "Laptop", price: 999 },
  { id: 2, name: "Phone", price: 699 },
  { id: 3, name: "Tablet", price: 499 },
];

export default function SSGPage() {
  const buildTime = globalThis.__ssg_build_time;

  return (
    <main className="min-h-screen p-8 bg-blue-50">
      <Link
        href="/"
        className="text-blue-600 hover:underline mb-6 inline-block"
      >
        &larr; Back to Home
      </Link>

      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-blue-700 mb-2">
          SSG: Static Site Generation
        </h1>
        <p className="text-blue-500 mb-6">
          This page was built at compile time. The data is baked into the HTML.
        </p>

        <div className="bg-white rounded-xl p-6 shadow mb-6">
          <h2 className="font-semibold text-gray-700 mb-2">Build Time</h2>
          <p className="text-2xl font-mono text-blue-600">{buildTime}</p>
          <p className="text-sm text-gray-400 mt-2">
            This timestamp was set when the app was built. It will NOT change on
            refresh.
          </p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow">
          <h2 className="font-semibold text-gray-700 mb-4">
            Products (fetched at build time)
          </h2>
          <ul className="divide-y">
            {PRODUCTS.map((p) => (
              <li key={p.id} className="py-3 flex justify-between">
                <span>{p.name}</span>
                <span className="font-mono">${p.price}</span>
              </li>
            ))}
          </ul>
          <p className="text-sm text-gray-400 mt-4">
            If you change the product list in the code, you must rebuild to see
            changes.
          </p>
        </div>
      </div>
    </main>
  );
}

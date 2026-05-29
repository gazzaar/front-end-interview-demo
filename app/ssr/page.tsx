import Link from "next/link";

function getRequestTime() {
  return new Date().toLocaleString();
}

function getUserData() {
  const userId = Math.floor(Math.random() * 1000);
  return {
    id: userId,
    name: `User #${userId}`,
    role: Math.random() > 0.5 ? "admin" : "viewer",
  };
}

export default function SSRPage() {
  const requestTime = getRequestTime();
  const user = getUserData();

  return (
    <main className="min-h-screen p-8 bg-green-50">
      <Link
        href="/"
        className="text-green-600 hover:underline mb-6 inline-block"
      >
        &larr; Back to Home
      </Link>

      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-green-700 mb-2">
          SSR: Server-Side Rendering
        </h1>
        <p className="text-green-500 mb-6">
          This page is built on every request. The data is always fresh.
        </p>

        <div className="bg-white rounded-xl p-6 shadow mb-6">
          <h2 className="font-semibold text-gray-700 mb-2">Request Time</h2>
          <p className="text-2xl font-mono text-green-600">{requestTime}</p>
          <p className="text-sm text-gray-400 mt-2">
            This timestamp changes on every refresh because the page is rendered
            on the server for each request.
          </p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow">
          <h2 className="font-semibold text-gray-700 mb-4">
            User Data (generated per request)
          </h2>
          <div className="space-y-2">
            <p>
              <span className="text-gray-500">ID:</span>{" "}
              <span className="font-mono">{user.id}</span>
            </p>
            <p>
              <span className="text-gray-500">Name:</span>{" "}
              <span className="font-mono">{user.name}</span>
            </p>
            <p>
              <span className="text-gray-500">Role:</span>{" "}
              <span className="font-mono">{user.role}</span>
            </p>
          </div>
          <p className="text-sm text-gray-400 mt-4">
            Refresh to see new random user data. Each request gets a unique
            response.
          </p>
        </div>
      </div>
    </main>
  );
}

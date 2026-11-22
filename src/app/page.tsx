
export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7faf7] text-gray-800">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-5 md:px-16">
        <h1 className="text-2xl font-bold text-green-700">
          🌱 Kindora
        </h1>

        <div className="flex items-center gap-6">
          <a href="#" className="font-medium">
            Upcoming Events
          </a>
          <a
            href="#"
            className="rounded-lg bg-green-700 px-5 py-2 text-white"
          >
            Login
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex min-h-[75vh] flex-col items-center justify-center px-6 text-center">
        <span className="rounded-full bg-green-100 px-5 py-2 text-sm font-semibold text-green-700">
          Together for a Better Tomorrow
        </span>

        <h2 className="mt-7 max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
          Small Acts,
          <span className="text-green-700">
            {" "}Big Changes.
          </span>
        </h2>

        <p className="mt-6 max-w-2xl text-lg text-gray-600">
          Connect with your community, participate in
          meaningful events, and make a positive difference
          in people's lives.
        </p>

        <a
          href="#events"
          className="mt-8 rounded-xl bg-green-700 px-8 py-4 font-semibold text-white transition hover:bg-green-800"
        >
          Explore Events →
        </a>
      </section>

      {/* Events */}
      <section id="events" className="px-6 py-16 text-center">
        <h2 className="text-3xl font-bold">
          Upcoming Events
        </h2>
        <p className="mt-4 text-gray-600">
          Discover opportunities to serve your community.
        </p>

        <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-green-100 bg-white p-10 shadow-sm">
          <p className="text-lg font-medium text-gray-500">
            Exciting community events are coming soon!
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-green-950 px-6 py-10 text-center text-white">
        <h2 className="text-2xl font-bold">Kindora 🌱</h2>
        <p className="mt-3 text-green-200">
          Together We Make a Difference.
        </p>
        <p className="mt-6 text-sm text-green-300">
          © 2026 Kindora. All rights reserved.
        </p>
      </footer>
    </main>
  );
}

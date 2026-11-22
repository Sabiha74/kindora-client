
"use client";

import { useEffect, useState } from "react";

export default function TestConnection() {
  const [message, setMessage] = useState("Connecting...");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/health`)
      .then((res) => {
        if (!res.ok) throw new Error("API request failed");
        return res.json();
      })
      .then((data) => {
        setMessage(data.message);
      })
      .catch(() => {
        setMessage("Server connection failed!");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center">
      <div className="rounded-xl border p-10 text-center">
        <h1 className="text-2xl font-bold">Kindora API Test</h1>
        <p className="mt-4">
          {loading ? "Connecting..." : message}
        </p>
      </div>
    </main>
  );
}

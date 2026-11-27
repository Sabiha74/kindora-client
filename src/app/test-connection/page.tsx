
"use client";

import { useEffect, useState } from "react";
import { AlertCircle, CheckCircle, Spinner } from "@/components/ui/icons";

export default function TestConnection() {
  const [message, setMessage] = useState("Connecting...");
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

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
        setFailed(true);
        setMessage("Server connection failed!");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <main className="flex flex-1 items-center justify-center bg-surface-2 px-4 py-16">
      <div className="w-full max-w-md rounded-card border border-border bg-surface p-10 text-center shadow-card">
        <span
          className={`mx-auto flex h-14 w-14 items-center justify-center rounded-full ${
            failed
              ? "bg-red-50 text-red-600 dark:bg-red-950/40 dark:text-red-400"
              : "bg-brand-50 text-brand-600 dark:bg-brand-900/40 dark:text-brand-300"
          }`}
        >
          {loading ? (
            <Spinner size={24} className="animate-spin" />
          ) : failed ? (
            <AlertCircle size={26} />
          ) : (
            <CheckCircle size={26} />
          )}
        </span>

        <h1 className="mt-6 text-xl font-bold tracking-tight text-foreground">
          Kindora API Test
        </h1>

        <p className="mt-3 text-sm text-muted">
          {loading ? "Connecting to the server…" : message}
        </p>
      </div>
    </main>
  );
}

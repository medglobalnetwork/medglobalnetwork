"use client";

import React from "react";
import Link from "next/link";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";

interface RouteErrorFallbackProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export function RouteErrorFallback({ error, reset }: RouteErrorFallbackProps) {
  const isChunkOrRscError =
    /chunk|loading.*module|dynamically imported module|failed to fetch rsc|server action/i.test(
      error?.message || ""
    );

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full rounded-2xl border border-[#e5e2dc] dark:border-[#30363d] bg-white dark:bg-[#161b22] p-6 sm:p-8 text-center shadow-sm">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400">
          <AlertTriangle className="h-6 w-6" />
        </div>

        <h2 className="text-lg sm:text-xl font-bold text-[#171717] dark:text-[#f0f6fc]">
          {isChunkOrRscError ? "App Update Available" : "Something went wrong"}
        </h2>

        <p className="mt-2 text-xs sm:text-sm text-[#6b655e] dark:text-[#8b949e] leading-relaxed">
          {isChunkOrRscError
            ? "A newer version of Med Global Network was deployed while your tab was open. Reloading will sync your session cleanly."
            : "We encountered an unexpected error while loading this page. You can retry or reload the page."}
        </p>

        {error?.digest && (
          <p className="mt-2 text-[11px] font-mono text-[#8c857d] dark:text-[#6e7681]">
            Error Ref: {error.digest}
          </p>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {!isChunkOrRscError && (
            <button
              type="button"
              onClick={() => reset()}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0f4c81] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#0c3c66] transition cursor-pointer"
            >
              <RefreshCw className="h-4 w-4" />
              <span>Try Again</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => window.location.reload()}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition cursor-pointer ${
              isChunkOrRscError
                ? "bg-[#0f4c81] text-white hover:bg-[#0c3c66]"
                : "border border-[#d8d3cb] dark:border-[#30363d] text-[#171717] dark:text-[#f0f6fc] hover:bg-[#f5f3ef] dark:hover:bg-[#21262d]"
            }`}
          >
            <RefreshCw className="h-4 w-4" />
            <span>Reload Page</span>
          </button>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#d8d3cb] dark:border-[#30363d] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#171717] dark:text-[#f0f6fc] hover:bg-[#f5f3ef] dark:hover:bg-[#21262d] transition"
          >
            <Home className="h-4 w-4" />
            <span>Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

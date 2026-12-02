"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex items-center justify-center bg-[#faf9f8] text-[#171717] px-4">
        <div className="max-w-md w-full rounded-2xl border border-[#e5e2dc] bg-white p-6 sm:p-8 text-center shadow-sm">
          <h2 className="text-xl font-bold text-[#171717]">Unexpected Application Error</h2>
          <p className="mt-2 text-sm text-[#6b655e]">
            {error?.message || "A critical error occurred. Reloading the app usually resolves this."}
          </p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => reset()}
              className="rounded-xl bg-[#0f4c81] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0c3c66] cursor-pointer"
            >
              Try Again
            </button>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="rounded-xl border border-[#d8d3cb] px-4 py-2.5 text-sm font-semibold text-[#171717] hover:bg-[#f5f3ef] cursor-pointer"
            >
              Reload App
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}

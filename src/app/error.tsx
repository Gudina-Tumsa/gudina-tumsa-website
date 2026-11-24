"use client";

import { useEffect } from "react";

// Shown instead of Next's generic "Application error: a client-side exception has occurred"
// when a page throws while rendering. Runs inside the root layout (providers/fonts intact).
export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error("Page error:", error);
    }, [error]);

    return (
        <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 px-6 text-center">
            <h1 className="text-2xl font-semibold text-gray-900">Something went wrong</h1>
            <p className="max-w-md text-gray-600">
                We couldn&apos;t load this page. Please try again, and if it keeps happening, come back in a moment.
            </p>
            <div className="flex gap-3">
                <button
                    onClick={() => reset()}
                    className="rounded-full bg-black px-6 py-2 text-white"
                >
                    Try again
                </button>
                <a href="/" className="rounded-full border border-gray-300 px-6 py-2 text-gray-900">
                    Go home
                </a>
            </div>
        </div>
    );
}

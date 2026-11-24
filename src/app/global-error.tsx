"use client";

import { useEffect } from "react";

// Last-resort fallback when the root layout itself crashes. It replaces the whole document,
// so it must render its own <html>/<body> and can't rely on the app's CSS or providers.
export default function GlobalError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error("Global error:", error);
    }, [error]);

    return (
        <html lang="en">
            <body
                style={{
                    margin: 0,
                    minHeight: "100vh",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 16,
                    padding: 24,
                    textAlign: "center",
                    fontFamily: "system-ui, sans-serif",
                    color: "#111",
                }}
            >
                <h1 style={{ fontSize: 24, fontWeight: 600, margin: 0 }}>Something went wrong</h1>
                <p style={{ maxWidth: 420, color: "#555", margin: 0 }}>
                    We couldn&apos;t load the page. Please try again, and if it keeps happening, come back in a moment.
                </p>
                <button
                    onClick={() => reset()}
                    style={{
                        background: "#000",
                        color: "#fff",
                        border: 0,
                        borderRadius: 999,
                        padding: "10px 24px",
                        cursor: "pointer",
                    }}
                >
                    Try again
                </button>
            </body>
        </html>
    );
}

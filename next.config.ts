import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const securityHeaders = [
    {
        key: "X-Frame-Options",
        value: "DENY",
    },
    {
        key: "X-Content-Type-Options",
        value: "nosniff",
    },
    {
        key: "Referrer-Policy",
        value: "strict-origin-when-cross-origin",
    },
    {
        key: "Permissions-Policy",
        value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
    },
    {
        key: "Strict-Transport-Security",
        value: "max-age=31536000; includeSubDomains; preload",
    },
    {
        key: "X-DNS-Prefetch-Control",
        value: "on",
    },
    {
        key: "Content-Security-Policy",
        value: `
            default-src 'self';
            script-src 'self' 'unsafe-inline' 'unsafe-eval' https://static.cloudflareinsights.com https://unpkg.com blob:;
            worker-src 'self' blob: https://unpkg.com;
            style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
            img-src 'self' data: blob: https://api.gudinatumsa.com https://gudinatumsa.com https://www.gudinatumsa.com https://*.gudinatumsa.com https://images.unsplash.com https://tecdn.b-cdn.net https://static.blinkist.com http://localhost:* http://127.0.0.1:*;
            font-src 'self' data: https://fonts.gstatic.com;
            connect-src 'self' https://api.gudinatumsa.com https://*.gudinatumsa.com https://api.chapa.co https://static.cloudflareinsights.com https://unpkg.com blob: http://localhost:* http://127.0.0.1:* ws://localhost:* ws://127.0.0.1:*;
            media-src 'self' blob: data: https://api.gudinatumsa.com http://localhost:* http://127.0.0.1:*;
            frame-src 'self' blob: https://checkout.chapa.co https://*.telebirr.et;
            frame-ancestors 'none';
            form-action 'self' https://checkout.chapa.co https://*.telebirr.et;
            base-uri 'self';
        `.replace(/\s{2,}/g, ' ').trim(),
    },
];

const nextConfig: NextConfig = {
    poweredByHeader: false,
    env: {
        NEXT_PUBLIC_BASE_URL: "http://localhost:3002"
        //NEXT_PUBLIC_BASE_URL: "https://api.gudinatumsa.com"
    },
    webpack: (config) => {
        // Disable canvas and encoding modules (for @react-pdf-viewer)
        config.resolve.alias.canvas = false;
        config.resolve.alias.encoding = false;

        // Important: return the modified config
        return config;
    },
    // Optional: If you need to ignore canvas during server-side rendering
    experimental: {
        serverComponentsExternalPackages: ['canvas'], // or ['@react-pdf-viewer/core']
    },
    async headers() {
        return [
            {
                source: "/:path*",
                headers: securityHeaders,
            },
        ];
    },
};

export default withNextIntl(nextConfig);

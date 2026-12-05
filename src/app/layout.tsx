import type { Metadata, Viewport } from "next";
import "../index.css";
import { Providers } from "./providers";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { ServiceWorkerRegister } from "@/components/ServiceWorkerRegister";

export const viewport: Viewport = {
  themeColor: "#3b82f6",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "VerseFinder - Discover Bible Verses Through Voice",
  description: "Record yourself speaking a Bible verse, or upload an audio file to see our recognition in action. Just like Shazam for scripture.",
  manifest: "/manifest.json?v=xmas2",
  icons: {
    icon: [
      { url: "/icon-192.png?v=xmas2", sizes: "192x192", type: "image/png" },
      { url: "/icon.svg?v=xmas2", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/apple-icon.png?v=xmas2", sizes: "180x180", type: "image/png" },
    ],
    shortcut: ["/icon-192.png?v=xmas2"],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "VerseFinder",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if (typeof window !== 'undefined' && 'serviceWorker' in navigator && (location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
                navigator.serviceWorker.getRegistrations().then(function(regs) {
                  for (var r of regs) { r.unregister(); }
                });
                if ('caches' in window) {
                  caches.keys().then(function(keys) {
                    for (var k of keys) { caches.delete(k); }
                  });
                }
              }
            `,
          }}
        />
      </head>
      <body className="font-sans antialiased overflow-x-hidden">
        <Providers>
          {children}
          <Toaster />
          <Sonner />
          <ServiceWorkerRegister />
        </Providers>
      </body>
    </html>
  );
}

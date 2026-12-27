import type { Metadata, Viewport } from "next";
import { GeistMono } from "geist/font/mono";
import localFont from "next/font/local";
import "./globals.css";
import { Analytics } from "./analytics";

// Bricolage Grotesque for headings and the wordmark (matches getbrian.xyz), DM Sans for body. Geist Mono
// stays for the diff gutters, similarity figures and file paths — that's a
// functional need, not brand type.
// Self-hosted on purpose: do not go back to next/font/google. It hashes the CSS
// that Google returns into the class name, and the server and client compiles
// fetch it separately, so two different responses leave <html> with classes the
// stylesheet never defines.
// Latin files from @fontsource-variable; licences are in ./fonts.
// Variable font, so 600-800 all come from one file. The opsz axis is what gives
// it the tight display cut at large sizes.
const bricolage = localFont({
  src: "./fonts/bricolage-grotesque-latin-opsz-normal.woff2",
  weight: "200 800",
  variable: "--font-heading",
  display: "swap",
});

// One variable file, declared as three faces so that font-semibold (600) keeps
// resolving to 700.
const dmSans = localFont({
  src: [
    { path: "./fonts/dm-sans-latin-wght-normal.woff2", weight: "400" },
    { path: "./fonts/dm-sans-latin-wght-normal.woff2", weight: "500" },
    { path: "./fonts/dm-sans-latin-wght-normal.woff2", weight: "700" },
  ],
  variable: "--font-dm-sans",
  display: "swap",
});

const siteUrl = "https://diffdoc.getbrian.xyz";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  // Title convention matches the sibling product sites (flow.getbrian.xyz:
  // "ContentFlow, built by Brian — …").
  title: {
    default: "DiffDoc, built by Brian — see exactly what changed",
    template: "%s · DiffDoc",
  },
  description:
    "Drop in two versions of a document. DiffDoc reads both, scores how far they've drifted, and marks up every insertion, deletion and edit. Built by Brian.",
  openGraph: {
    title: "DiffDoc, built by Brian — see exactly what changed",
    description:
      "One clause changed. Did anyone catch it? DiffDoc marks up exactly what moved between two versions of a document, then lets you comment, edit and export it.",
    url: siteUrl,
    siteName: "DiffDoc",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "GetBrian DiffDoc — see exactly what changed",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DiffDoc, built by Brian — see exactly what changed",
    description:
      "One clause changed. Did anyone catch it? DiffDoc marks up exactly what moved between two versions of a document.",
    images: ["/og-image.png"],
  },
  // The masterbrand icon set, same files and paths as www.getbrian.xyz.
  // public/favicon.ico is served at /favicon.ico for the Vercel project tile.
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

// Apply the saved/system theme before paint to avoid a flash of the wrong theme.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark');}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${dmSans.variable} ${GeistMono.variable} ${bricolage.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full bg-background text-ink">
        {children}
        <Analytics />
      </body>
    </html>
  );
}

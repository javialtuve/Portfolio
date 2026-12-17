import type { ReactNode } from "react"
import type { Metadata } from "next"
import "./styles.css"
import PortfolioShell from "./portfolio-shell"

const title = "Javiana Altuve | Diseñadora UX/UI"
const description =
  "Diseño productos digitales claros y funcionales para B2B SaaS y comercio electrónico."
const socialImage = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Javiana Altuve — Diseñadora UX/UI",
}

export const metadata: Metadata = {
  metadataBase: new URL("https://javianaaltuve.com"),
  title,
  description,
  robots: { follow: false, index: false },
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title,
    description,
    url: "https://javianaaltuve.com",
    type: "website",
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [socialImage],
  },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" data-scroll-behavior="smooth">
      <body className="min-h-screen antialiased">
        <div id="root" tabIndex={-1}>
          <PortfolioShell>{children}</PortfolioShell>
        </div>
      </body>
    </html>
  )
}

import type { ReactNode } from "react"
import type { Metadata } from "next"
import "./styles.css"
import PortfolioShell from "./portfolio-shell"

const title = "JavianaAltuve"
const description =
  "Showcase your work with a customizable portfolio platform designed for creatives and professionals to highlight their skills and attract opportunities."

export const metadata: Metadata = {
  title,
  description,
  robots: { follow: false, index: false },
  icons: { icon: "/favicon.svg" },
  openGraph: { title, description },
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

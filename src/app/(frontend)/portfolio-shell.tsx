import type { ReactNode } from 'react'
import { PortfolioLayout } from './portfolio'

export default function PortfolioShell({ children }: { children: ReactNode }) {
  return <PortfolioLayout>{children}</PortfolioLayout>
}

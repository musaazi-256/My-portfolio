import { Inter } from 'next/font/google'
import './quotation.css'
import './brand.css'

const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-bm-inter', display: 'swap' })

export default function BuwuleMayigaQuotationLayout({ children }: { children: React.ReactNode }) {
  return <div className={inter.variable}>{children}</div>
}

import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { QuoteNav } from '@/components/quotation/QuoteNav'
import {
  CLIENT, ISSUE_DATE, ISSUER, QUOTE, USD_RATE, VALIDITY, assumptions, deliverables, formatUgx, grandTotal,
  hosting, hostingTotal, labour, labourTotal, lineTotal, number, optional, optionalTotal, payments, scope, sections,
  type QuoteLine,
} from './data'

export const metadata: Metadata = {
  // The title becomes the default file name when saving as PDF.
  title: `Quotation ${QUOTE.number} - Buwule & Mayiga Advocates - Website & CMS`,
  description: 'Website design, development, deployment and hosting quotation for Buwule & Mayiga Advocates.',
  robots: { index: false, follow: false },
}

function Section({ id, title, narrative, children }: { id: string; title: string; narrative?: boolean; children: ReactNode }) {
  return <section id={id} className={`quotation-section ${narrative ? 'quotation-narrative' : ''}`}><h2>{title}</h2>{children}</section>
}

function Rows({ lines }: { lines: QuoteLine[] }) {
  return (
    <>
      {lines.map(line => (
        <tr key={line.item}>
          <td>{line.item}{line.note && <span className="item-note">{line.note}</span>}</td>
          <td data-label="Qty">{line.qty} {line.unit}{line.qty > 1 ? 's' : ''}</td>
          <td data-label="Unit rate (UGX)">{number(line.rate)}{line.usd && <span className="item-note">US${line.usd} × {number(USD_RATE)}</span>}</td>
          <td data-label="Amount (UGX)">{number(lineTotal(line))}</td>
        </tr>
      ))}
    </>
  )
}

function GroupRow({ label, total }: { label: string; total?: number }) {
  return <tr className="bm-group-row"><th scope="rowgroup" colSpan={3}>{label}</th><td data-label="Subtotal (UGX)">{total !== undefined ? number(total) : ''}</td></tr>
}

export default async function BuwuleMayigaQuotationPage({ searchParams }: { searchParams?: Promise<{ mode?: string; print?: string }> }) {
  const params = searchParams ? await searchParams : undefined
  const finance = params?.mode === 'finance' || params?.print === 'finance'
  return (
    <main id="main-content" className={`quote-doc bm-quote ${finance ? 'view-finance-only' : ''}`}>
      <QuoteNav title="Buwule & Mayiga Quotation" subtitle="Website, CMS & hosting" sections={sections} initialMode={finance ? 'finance' : 'all'} />
      <article id="top" className="quotation-sheet">
        <header className="quotation-header">
          <div>
            <a className="quotation-wordmark" href={`https://${ISSUER.website}`}>musaazi<span>.</span></a>
            <p>{ISSUER.name}</p>
            <p>{ISSUER.title}</p>
            <p>{ISSUER.location} · {ISSUER.phone}</p>
            <p><a href={`mailto:${ISSUER.email}`}>{ISSUER.email}</a></p>
          </div>
          <div className="quotation-reference">
            <h1>Quotation</h1>
            <p className="reference-number">{QUOTE.number}</p>
            <dl><div><dt>Issue date</dt><dd>{ISSUE_DATE}</dd></div><div><dt>Validity</dt><dd>{VALIDITY}</dd></div><div><dt>Currency</dt><dd>Ugandan shillings (UGX)</dd></div></dl>
          </div>
        </header>

        <div className="quotation-parties">
          <div className="bm-client">
            <p className="quotation-label">Prepared for</p>
            <div className="bm-client-id">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/quotation/buwule-mayiga/bm-mark.png" alt="" width={48} height={48} />
              <div>
                <h2>{CLIENT.name}</h2>
                <p>{CLIENT.address}</p>
                <p>{CLIENT.email} · {CLIENT.website}</p>
              </div>
            </div>
          </div>
          <div><p className="quotation-label">Project</p><h2>Website &amp; Content Management Platform</h2><p>{QUOTE.subtitle}</p></div>
        </div>

        <Section id="commercials" title="Quotation details">
          <div className="quotation-table-scroll">
            <table className="quotation-items">
              <caption className="sr-only">Website, CMS and hosting costs, in UGX</caption>
              <thead><tr><th scope="col">Description</th><th scope="col">Qty</th><th scope="col">Unit rate (UGX)</th><th scope="col">Amount (UGX)</th></tr></thead>
              <tbody>
                <GroupRow label="A. Design, development & deployment" total={labourTotal} />
                <Rows lines={labour} />
                <GroupRow label="B. Hosting — 12 months" total={hostingTotal} />
                <Rows lines={hosting} />
              </tbody>
            </table>
          </div>
          <div className="quotation-totals"><dl>
            <div><dt>A. Design, development &amp; deployment</dt><dd>{formatUgx(labourTotal)}</dd></div>
            <div><dt>B. Hosting (Vercel, 12 months)</dt><dd>{formatUgx(hostingTotal)}</dd></div>
            <div><dt>Tax</dt><dd>{formatUgx(0)}</dd></div>
            <div className="grand-total"><dt>Total quotation</dt><dd>{formatUgx(grandTotal)}</dd></div>
          </dl></div>

          <div className="bm-optional">
            <h3>Optional — not included in the total</h3>
            <div className="quotation-table-scroll">
              <table className="quotation-items">
                <caption className="sr-only">Optional items, in UGX</caption>
                <thead><tr><th scope="col">Description</th><th scope="col">Qty</th><th scope="col">Unit rate (UGX)</th><th scope="col">Amount (UGX)</th></tr></thead>
                <tbody><Rows lines={optional} /></tbody>
              </table>
            </div>
            <p>If the firm opts for Supabase, the total becomes {formatUgx(grandTotal + optionalTotal)}.</p>
          </div>

          <div className="quotation-terms">
            <div>
              <h3>Payment terms</h3>
              {payments.map(row => <p key={row.stage}><strong>{row.stage}: {formatUgx(row.amount)}</strong><br />{row.timing}.</p>)}
              <h3 className="bm-subhead">Payment methods</h3>
              <p><strong>MTN Mobile Money:</strong> +256783244291<br />Account name: Musaazi Ignatiusofloyola</p>
              <p><strong>Bank transfer:</strong> Equity Bank Uganda<br />Account name: Musaazi Ignatiusofloyola<br />Account number: 1036100949676<br />SWIFT code: EQBLUGKAXXX</p>
            </div>
            <div>
              <h3>What the total covers</h3>
              <p>Design, development and deployment of the firm’s website and CMS (UGX 1,500,000, including 2 months of Figma at US$20/month), and 12 months of Vercel Pro hosting at US$20/month.</p>
              <p>USD amounts are converted at UGX {number(USD_RATE)} per US$1.</p>
              <p>Supabase is optional: Vercel can serve as its replacement.</p>
            </div>
          </div>
        </Section>

        <Section id="summary" title="Project overview" narrative>
          <p>Design, build and launch of the Buwule &amp; Mayiga Advocates digital platform: a public website presenting the firm’s 30+ years of corporate and commercial practice, its people, practice areas and insights, and a content management system that lets the firm’s team publish and manage content, clients and enquiries through an approval workflow. The site is deployed on Vercel at www.buwuleandmayiga.com.</p>
        </Section>

        <Section id="scope" title="Work delivered" narrative>
          <div className="quotation-scope">{scope.map(group => <div key={group.title}><h3>{group.title}</h3><ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul></div>)}</div>
        </Section>

        <Section id="deliverables" title="Deliverables" narrative>
          <div className="quotation-scope">{deliverables.map(item => <div key={item.title}><h3>{item.title}</h3><p>{item.body}</p></div>)}</div>
        </Section>

        <Section id="hosting" title="Hosting & subscriptions" narrative>
          <dl className="quotation-timeline">
            <div><dt>Figma</dt><dd><strong>US$20 / month × 2 months</strong> — design platform used for the interface system and page designs. Included in the design &amp; development fee.</dd></div>
            <div><dt>Vercel Pro</dt><dd><strong>US$20 / month × 12 months</strong> — hosting for the website and CMS, with global CDN, SSL and automatic deployments.</dd></div>
            <div><dt>Supabase Pro</dt><dd><strong>US$25 / month × 12 months (optional)</strong> — managed database and authentication. Not required: Vercel can be used in its place.</dd></div>
          </dl>
        </Section>

        <Section id="assumptions" title="Assumptions & exclusions" narrative>
          <ul>{assumptions.map(item => <li key={item}>{item}</li>)}</ul>
        </Section>

        <Section id="acceptance" title="Acceptance">
          <p>To accept this quotation for <strong>{formatUgx(grandTotal)}</strong>, sign below or confirm by email.</p>
          <div className="quotation-signatures">
            <div><h3>For {CLIENT.name}</h3><p>Name: <span /></p><p>Signature: <span /></p><p>Date: <span /></p></div>
            <div><h3>Prepared by</h3><p><strong>{ISSUER.name}</strong></p><p>{ISSUER.title}</p><p>{ISSUE_DATE}</p></div>
          </div>
        </Section>

        <footer className="quotation-footer"><span>{QUOTE.number} · {CLIENT.name} · <em>{CLIENT.tagline}</em></span><a href={`https://${ISSUER.website}`}>{ISSUER.website}</a></footer>
      </article>
    </main>
  )
}

import { HeadContent, Link, Scripts, createRootRoute } from '@tanstack/react-router'

import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'FreshTees — Wear Your Vibe' },
      {
        name: 'description',
        content:
          'Funny & motivational tees for people who keep it real. 100% cotton. Fast shipping.',
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <header
          style={{
            borderBottom: '2.5px solid var(--ink)',
            background: 'var(--cream)',
            position: 'sticky',
            top: 0,
            zIndex: 100,
          }}
        >
          <div
            style={{
              maxWidth: '1280px',
              margin: '0 auto',
              padding: '0 24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              height: '60px',
            }}
          >
            <Link to="/" style={{ textDecoration: 'none' }}>
              <span
                className="font-display"
                style={{ fontSize: '1.8rem', color: 'var(--ink)', letterSpacing: '0.05em' }}
              >
                FRESH<span style={{ color: 'var(--orange)' }}>TEES</span>
              </span>
            </Link>
            <span
              style={{
                fontFamily: "'Instrument Sans', sans-serif",
                fontSize: '0.75rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#777',
                fontWeight: 600,
              }}
            >
              Free shipping over $50
            </span>
          </div>
        </header>
        {children}
        <footer
          style={{
            borderTop: '2.5px solid var(--ink)',
            marginTop: '80px',
            padding: '40px 24px',
            textAlign: 'center',
            background: 'var(--ink)',
            color: 'var(--cream)',
          }}
        >
          <p
            className="font-display"
            style={{ fontSize: '2rem', margin: '0 0 8px', letterSpacing: '0.05em' }}
          >
            FRESH<span style={{ color: 'var(--orange)' }}>TEES</span>
          </p>
          <p style={{ fontSize: '0.85rem', color: '#aaa', margin: 0 }}>
            Wear your vibe. No cap. Ships in 3–5 business days.
          </p>
        </footer>
        <Scripts />
      </body>
    </html>
  )
}

import { Link, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/checkout/cancel')({
  component: CheckoutCancel,
})

function CheckoutCancel() {
  return (
    <div
      style={{
        minHeight: '70vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 24px',
      }}
    >
      <div
        style={{
          border: '2.5px solid var(--ink)',
          borderRadius: '20px',
          padding: '56px 48px',
          textAlign: 'center',
          maxWidth: '480px',
          background: 'var(--cream)',
        }}
      >
        <div
          style={{
            width: '72px',
            height: '72px',
            background: 'var(--cream)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 24px',
            border: '2.5px solid var(--ink)',
          }}
        >
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <path
              d="M7 7L21 21M21 7L7 21"
              stroke="var(--ink)"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <h1
          className="font-display"
          style={{ fontSize: '3rem', lineHeight: 1, margin: '0 0 12px', letterSpacing: '0.02em' }}
        >
          CHECKOUT
          <br />
          <span style={{ color: '#999' }}>CANCELLED.</span>
        </h1>
        <p
          style={{
            fontFamily: "'Instrument Sans', sans-serif",
            color: '#555',
            lineHeight: 1.6,
            marginBottom: '32px',
          }}
        >
          No charges were made. The tee is still out there waiting for you.
        </p>
        <Link to="/" className="btn-primary" style={{ display: 'inline-flex' }}>
          BACK TO TEES
        </Link>
      </div>
    </div>
  )
}

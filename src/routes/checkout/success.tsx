import { Link, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/checkout/success')({
  component: CheckoutSuccess,
})

function CheckoutSuccess() {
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
            background: '#2E7D4F',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 24px',
            border: '2.5px solid var(--ink)',
          }}
        >
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <path
              d="M6 16L13 23L26 9"
              stroke="#F0FFF4"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <h1
          className="font-display"
          style={{ fontSize: '3rem', lineHeight: 1, margin: '0 0 12px', letterSpacing: '0.02em' }}
        >
          ORDER PLACED.
          <br />
          <span style={{ color: 'var(--orange)' }}>YOU'RE FRESH.</span>
        </h1>
        <p
          style={{
            fontFamily: "'Instrument Sans', sans-serif",
            color: '#555',
            lineHeight: 1.6,
            marginBottom: '32px',
          }}
        >
          Your tee is on its way. Confirmation email incoming. Go flex on everyone.
        </p>
        <Link to="/" className="btn-primary" style={{ display: 'inline-flex' }}>
          SHOP MORE TEES
        </Link>
      </div>
    </div>
  )
}

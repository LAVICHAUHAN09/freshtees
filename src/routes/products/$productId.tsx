import { Link, createFileRoute } from '@tanstack/react-router'
import products, { type Product } from '../../data/products'
import { BuyButton } from '@/components/BuyButton'

export const Route = createFileRoute('/products/$productId')({
  component: RouteComponent,
  loader: async ({ params }) => {
    const product = products.find((product) => product.id === +params.productId)
    if (!product) {
      throw new Error('Product not found')
    }
    return product
  },
})

function TeePreviewLarge({ product }: { product: Product }) {
  const lines = product.slogan.split('\n')
  return (
    <div
      style={{
        background: product.color,
        width: '100%',
        aspectRatio: '1',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px',
        borderRadius: '20px',
        border: '3px solid var(--ink)',
      }}
    >
      <div style={{ textAlign: 'center' }}>
        {lines.map((line, i) => (
          <div
            key={i}
            style={{
              fontFamily: "'Bebas Neue', Impact, sans-serif",
              color: product.textColor,
              fontSize: 'clamp(2.5rem, 6vw, 5rem)',
              lineHeight: 1.0,
              letterSpacing: '0.03em',
            }}
          >
            {line}
          </div>
        ))}
      </div>
    </div>
  )
}

function RouteComponent() {
  const product = Route.useLoaderData()

  return (
    <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '40px 24px' }}>
      <Link
        to="/"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          textDecoration: 'none',
          color: 'var(--ink)',
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: '1rem',
          letterSpacing: '0.08em',
          marginBottom: '32px',
          opacity: 0.6,
        }}
      >
        &larr; BACK TO ALL TEES
      </Link>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '48px',
          alignItems: 'start',
        }}
      >
        <TeePreviewLarge product={product} />

        <div style={{ paddingTop: '8px' }}>
          <span
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: '0.7rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color:
                product.category === 'funny'
                  ? 'var(--orange)'
                  : product.category === 'motivational'
                    ? '#444'
                    : '#7c5cbf',
              border: `1.5px solid currentColor`,
              borderRadius: '4px',
              padding: '2px 8px',
              display: 'inline-block',
              marginBottom: '16px',
            }}
          >
            {product.category}
          </span>

          <h1
            className="font-display"
            style={{
              fontSize: 'clamp(2.2rem, 5vw, 4rem)',
              lineHeight: 0.95,
              margin: '0 0 20px',
              letterSpacing: '0.02em',
            }}
          >
            {product.name.toUpperCase()}
          </h1>

          <p
            style={{
              fontFamily: "'Instrument Sans', sans-serif",
              fontSize: '1.05rem',
              color: '#444',
              lineHeight: 1.7,
              marginBottom: '32px',
            }}
          >
            {product.description}
          </p>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '24px',
              marginBottom: '32px',
              flexWrap: 'wrap',
            }}
          >
            <span
              className="font-display"
              style={{ fontSize: '3rem', letterSpacing: '0.02em' }}
            >
              ${product.price}
            </span>
            <BuyButton productId={product.id} />
          </div>

          <div
            style={{
              borderTop: '2px solid var(--ink)',
              paddingTop: '24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            {[
              '100% ringspun cotton',
              'Unisex relaxed fit',
              'Ships in 3–5 business days',
              'Free returns within 30 days',
            ].map((detail) => (
              <div
                key={detail}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  fontFamily: "'Instrument Sans', sans-serif",
                  fontSize: '0.9rem',
                  color: '#555',
                }}
              >
                <span
                  style={{
                    width: '6px',
                    height: '6px',
                    background: 'var(--orange)',
                    borderRadius: '50%',
                    flexShrink: 0,
                  }}
                />
                {detail}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

import { Link, createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import products, { type Product } from '@/data/products'
import { BuyButton } from '@/components/BuyButton'

export const Route = createFileRoute('/')({
  component: ProductsIndex,
})

type Category = 'all' | 'funny' | 'motivational' | 'relatable'

function TeePreview({ product }: { product: Product }) {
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
        padding: '24px',
      }}
    >
      <div style={{ textAlign: 'center' }}>
        {lines.map((line, i) => (
          <div
            key={i}
            style={{
              fontFamily: "'Bebas Neue', Impact, sans-serif",
              color: product.textColor,
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              lineHeight: 1.05,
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

const CATEGORY_LABELS: Record<Category, string> = {
  all: 'All Tees',
  funny: 'Funny',
  motivational: 'Motivational',
  relatable: 'Relatable',
}

function ProductsIndex() {
  const [activeCategory, setActiveCategory] = useState<Category>('all')

  const filtered =
    activeCategory === 'all' ? products : products.filter((p) => p.category === activeCategory)

  return (
    <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '48px 24px' }}>
      {/* Hero */}
      <div style={{ marginBottom: '56px' }}>
        <div
          className="font-display"
          style={{
            fontSize: 'clamp(3.5rem, 10vw, 8rem)',
            lineHeight: 0.9,
            letterSpacing: '0.02em',
            marginBottom: '16px',
          }}
        >
          WEAR YOUR
          <br />
          <span style={{ color: 'var(--orange)' }}>VIBE.</span>
        </div>
        <p
          style={{
            fontFamily: "'Instrument Sans', sans-serif",
            fontSize: '1.1rem',
            color: '#555',
            maxWidth: '480px',
            lineHeight: 1.6,
            marginBottom: '32px',
          }}
        >
          Funny tees. Motivational tees. Tees that say what you're thinking but were too polite to
          say out loud. 100% ringspun cotton.
        </p>

        {/* Category filter */}
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          {(['all', 'funny', 'motivational', 'relatable'] as Category[]).map((cat) => (
            <button
              key={cat}
              className={`filter-pill pill-${cat} ${activeCategory === cat ? 'pill-active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {CATEGORY_LABELS[cat]}
            </button>
          ))}
        </div>
      </div>

      {/* Products grid — alternating layout */}
      <div>
        {filtered.map((product, index) => (
          <div
            key={product.id}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '24px',
              marginBottom: '48px',
              alignItems: 'center',
            }}
          >
            {/* Tee preview */}
            <div className="tee-card" style={{ order: index % 2 === 0 ? 0 : 1 }}>
              <Link
                to="/products/$productId"
                params={{ productId: product.id.toString() }}
                style={{ display: 'block', textDecoration: 'none' }}
              >
                <TeePreview product={product} />
              </Link>
            </div>

            {/* Info panel */}
            <div style={{ padding: '8px 0', order: index % 2 === 0 ? 1 : 0 }}>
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
                  marginBottom: '12px',
                }}
              >
                {product.category}
              </span>

              <Link
                to="/products/$productId"
                params={{ productId: product.id.toString() }}
                style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
              >
                <h2
                  className="font-display"
                  style={{
                    fontSize: 'clamp(1.8rem, 3vw, 2.8rem)',
                    lineHeight: 1,
                    margin: '0 0 12px',
                    letterSpacing: '0.02em',
                  }}
                >
                  {product.name.toUpperCase()}
                </h2>
              </Link>

              <p
                style={{
                  fontFamily: "'Instrument Sans', sans-serif",
                  fontSize: '1rem',
                  color: '#555',
                  lineHeight: 1.6,
                  marginBottom: '24px',
                }}
              >
                {product.shortDescription}
              </p>

              <div
                style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}
              >
                <span
                  className="font-display"
                  style={{ fontSize: '2rem', letterSpacing: '0.02em' }}
                >
                  ${product.price}
                </span>
                <BuyButton productId={product.id} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '80px 0' }}>
          <p className="font-display" style={{ fontSize: '3rem', color: '#ccc' }}>
            NO TEES HERE YET
          </p>
        </div>
      )}
    </div>
  )
}

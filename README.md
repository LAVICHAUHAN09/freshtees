# FreshTees

FreshTees is an e-commerce storefront selling funny and motivational t-shirts. Customers can browse 20 unique tees across three categories (funny, relatable, motivational), view product detail pages, and purchase via Stripe Checkout.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + custom CSS variables |
| Payments | Stripe Checkout |
| Language | TypeScript 5.7 (strict mode) |
| Deployment | Netlify |

## Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set environment variables in `.env`:
   ```
   STRIPE_SECRET_KEY=sk_test_...
   SITE_URL=http://localhost:3000
   ```

3. Start the dev server:
   ```bash
   npm run dev
   ```
   The app runs at `http://localhost:3000` (or port 8888 via `netlify dev`).

4. Build for production:
   ```bash
   npm run build
   ```

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `STRIPE_SECRET_KEY` | Yes (for checkout) | Stripe secret key for creating checkout sessions |
| `SITE_URL` | Optional | Used for Stripe redirect URLs (defaults to `http://localhost:3000`) |

Without `STRIPE_SECRET_KEY`, the site renders but the Buy Now button shows "Checkout Unavailable".

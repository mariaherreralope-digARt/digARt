# digARt - Digital Art Marketplace

A modern, full-stack SaaS Minimum Viable Product built with Next.js 14, TypeScript, Prisma, and Stripe.

## Features

- **Authentication**: Secure email/password login using NextAuth.js v5.
- **User Dashboard**: Responsive dashboard with profile management.
- **Item Management**: Full CRUD capabilities for items (Create, Read, Update, Delete).
- **Marketplace**: Public-facing landing page and item details view.
- **Transactions**: Atomic purchase flow with optimistic concurrency control.
- **Payments**: Real payment processing via Stripe integration (Checkout & Webhooks).
- **History**: Purchase and Sales history tracking.
- **Audit Logging**: Comprehensive logging of user actions.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Database**: PostgreSQL (via Prisma ORM)
- **Styling**: Tailwind CSS, shadcn/ui
- **Auth**: NextAuth.js v5
- **Payments**: Stripe
- **Validation**: Zod
- **State**: Zustand (available), Server Actions

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database
- Stripe Account

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/yourusername/azure-pioneer.git
    cd azure-pioneer
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Set up environment variables:
    Copy `.env.example` to `.env` and fill in your secrets.
    ```bash
    cp .env.example .env
    ```
    Required variables:
    - `DATABASE_URL`
    - `AUTH_SECRET`
    - `STRIPE_SECRET_KEY`
    - `STRIPE_PUBLISHABLE_KEY`
    - `STRIPE_WEBHOOK_SECRET`

4.  Initialize the database:
    ```bash
    npx prisma db push
    ```

5.  Run the development server:
    ```bash
    npm run dev
    ```

6.  Open [http://localhost:3000](http://localhost:3000) in your browser.

## Webhook Testing

To test Stripe webhooks locally:

```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

## License

MIT

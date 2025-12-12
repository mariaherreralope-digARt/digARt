# Quick Deployment to Vercel

## Step 1: Deploy to Vercel

1. Go to https://vercel.com and sign in with GitHub
2. Click "Add New..." → "Project"
3. Select `azure-pioneer` repository
4. Click "Deploy" (use default settings)

## Step 2: Add Environment Variables

After first deployment, go to **Settings → Environment Variables** and add:

```
DATABASE_URL
postgresql://postgres.USER:PASSWORD@host:5432/postgres

AUTH_SECRET
(Generate a secure random string)

NEXTAUTH_URL
https://YOUR-APP.vercel.app

NEXTAUTH_SECRET
(Generate a secure random string)

STRIPE_SECRET_KEY
sk_test_...

STRIPE_PUBLISHABLE_KEY
pk_test_...

STRIPE_WEBHOOK_SECRET
whsec_...
```

**Important**: Replace `https://YOUR-APP.vercel.app` with your actual Vercel URL after deployment.

## Step 3: Redeploy

After adding environment variables:
1. Go to Deployments tab
2. Click the three dots on latest deployment
3. Click "Redeploy"

## Step 4: Configure Stripe Webhook

1. Go to https://dashboard.stripe.com/test/webhooks
2. Click "Add endpoint"
3. Endpoint URL: `https://YOUR-APP.vercel.app/api/webhooks/stripe`
4. Select event: `checkout.session.completed`
5. Click "Add endpoint"
6. Copy the signing secret (starts with `whsec_`)
7. Update `STRIPE_WEBHOOK_SECRET` in Vercel
8. Redeploy again

## Step 5: Test Your App!

Visit your Vercel URL and test:
- Login
- Browse marketplace
- Make a test purchase
- Verify transaction appears in dashboard

---

**Need detailed instructions?** See [deployment-plan.md](file:///c:/Users/Asus/.gemini/antigravity/brain/b9f5d007-082b-472b-b64c-992e4e7d7480/deployment-plan.md)

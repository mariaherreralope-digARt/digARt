# Stripe CLI Installation Guide for Windows

## Option 1: Install via Direct Download (Recommended)

1. Download the latest Stripe CLI from:
   https://github.com/stripe/stripe-cli/releases/latest

2. Download `stripe_X.X.X_windows_x86_64.zip`

3. Extract the ZIP file

4. Move `stripe.exe` to a permanent location (e.g., `C:\Program Files\Stripe\`)

5. Add the directory to your PATH environment variable

6. Verify installation: `stripe --version`

## Option 2: Install via Scoop

If you have Scoop installed:
```powershell
scoop bucket add stripe https://github.com/stripe/scoop-stripe-cli.git
scoop install stripe
```

## After Installation

1. Login to Stripe:
   ```bash
   stripe login
   ```

2. Forward webhooks to your local server:
   ```bash
   stripe listen --forward-to localhost:3000/api/webhooks/stripe
   ```

3. The command will output a webhook signing secret (whsec_...)
   - This is temporary and only for local testing
   - Your production webhook secret is already in .env

## Quick Test Without Installing CLI

If you want to skip Stripe CLI installation for now, you can:
1. Deploy to production/staging where webhooks work automatically
2. Or manually verify the webhook handler code (which I've already reviewed and looks correct)

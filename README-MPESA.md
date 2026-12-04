# M-Pesa STK Push setup

1. Copy `.env.example` to `.env`.
2. Add your Daraja consumer key, consumer secret, passkey, shortcode, and public callback URL.
3. Use Safaricom sandbox credentials while testing. Do not commit `.env`.
4. Start the API: `npm.cmd run dev:api`
5. Start the website: `npm.cmd run dev`

The callback must be publicly reachable. For local testing, use a secure tunnel such as ngrok and set `MPESA_CALLBACK_URL` to `https://YOUR-TUNNEL-ID.ngrok-free.app/api/mpesa/callback`.

Before production, switch `MPESA_ENVIRONMENT=production`, use your live Daraja credentials and live shortcode, and deploy the API on a server that supports Node.js.

import 'dotenv/config'
import express from 'express'

const app = express()
app.use(express.json())

const PORT = Number(process.env.PORT || 3001)
const SANDBOX = process.env.MPESA_ENVIRONMENT === 'sandbox'
const DARJA_BASE = SANDBOX
  ? 'https://sandbox.safaricom.co.ke'
  : 'https://api.safaricom.co.ke'

const transactions = new Map()

function normalizePhone(phone) {
  const digits = String(phone).replace(/\D/g, '')
  if (digits.startsWith('254') && digits.length === 12) return digits
  if (digits.startsWith('0') && digits.length === 10) return `254${digits.slice(1)}`
  if (digits.startsWith('7') && digits.length === 9) return `254${digits}`
  throw new Error('Enter a valid Kenyan M-Pesa phone number.')
}

async function getAccessToken() {
  const { MPESA_CONSUMER_KEY, MPESA_CONSUMER_SECRET } = process.env
  if (!MPESA_CONSUMER_KEY || !MPESA_CONSUMER_SECRET) {
    throw new Error('M-Pesa API credentials are not configured.')
  }

  const credentials = Buffer.from(`${MPESA_CONSUMER_KEY}:${MPESA_CONSUMER_SECRET}`).toString('base64')
  const response = await fetch(`${DARJA_BASE}/oauth/v1/generate?grant_type=client_credentials`, {
    headers: { Authorization: `Basic ${credentials}` },
  })
  const data = await response.json()
  if (!response.ok || !data.access_token) throw new Error(data.errorMessage || 'Unable to authenticate with M-Pesa.')
  return data.access_token
}

app.post('/api/mpesa/stkpush', async (req, res) => {
  try {
    const { phone, amount, accountReference } = req.body
    const normalizedPhone = normalizePhone(phone)
    const amountNumber = Number(amount)
    if (!Number.isFinite(amountNumber) || amountNumber < 1) {
      return res.status(400).json({ message: 'Enter a valid payment amount.' })
    }

    const { MPESA_SHORTCODE, MPESA_PASSKEY, MPESA_CALLBACK_URL } = process.env
    if (!MPESA_SHORTCODE || !MPESA_PASSKEY || !MPESA_CALLBACK_URL) {
      return res.status(500).json({ message: 'M-Pesa payment settings are not configured.' })
    }

    const timestamp = new Date().toISOString().replace(/[-T:.Z]/g, '').slice(0, 14)
    const password = Buffer.from(`${MPESA_SHORTCODE}${MPESA_PASSKEY}${timestamp}`).toString('base64')
    const accessToken = await getAccessToken()

    const response = await fetch(`${DARJA_BASE}/mpesa/stkpush/v1/processrequest`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        BusinessShortCode: MPESA_SHORTCODE,
        Password: password,
        Timestamp: timestamp,
        TransactionType: 'CustomerPayBillOnline',
        Amount: Math.round(amountNumber),
        PartyA: normalizedPhone,
        PartyB: MPESA_SHORTCODE,
        PhoneNumber: normalizedPhone,
        CallBackURL: MPESA_CALLBACK_URL,
        AccountReference: String(accountReference || 'Little Stars').slice(0, 12),
        TransactionDesc: 'School fee deposit',
      }),
    })

    const data = await response.json()
    if (!response.ok || data.ResponseCode !== '0') {
      return res.status(400).json({ message: data.errorMessage || data.ResponseDescription || 'M-Pesa could not start the payment.' })
    }

    transactions.set(data.CheckoutRequestID, { status: 'pending', receipt: null })
    res.json({ checkoutRequestId: data.CheckoutRequestID, message: data.CustomerMessage })
  } catch (error) {
    res.status(400).json({ message: error instanceof Error ? error.message : 'Unable to start M-Pesa payment.' })
  }
})

app.post('/api/mpesa/callback', (req, res) => {
  const result = req.body?.Body?.stkCallback
  if (!result) return res.sendStatus(400)

  if (result.ResultCode === 0) {
    const receipt = result.CallbackMetadata?.Item?.find(item => item.Name === 'MpesaReceiptNumber')?.Value
    transactions.set(result.CheckoutRequestID, { status: 'successful', receipt: receipt || null })
  } else {
    transactions.set(result.CheckoutRequestID, { status: 'failed', receipt: null, message: result.ResultDesc })
  }
  res.json({ ResultCode: 0, ResultDesc: 'Accepted' })
})

app.get('/api/mpesa/status/:checkoutRequestId', (req, res) => {
  res.json(transactions.get(req.params.checkoutRequestId) || { status: 'unknown' })
})

app.listen(PORT, () => {
  console.log(`M-Pesa API listening on http://localhost:${PORT}`)
})

import crypto from 'crypto'
import jwt from 'jsonwebtoken'

export function generateNonce() {
  return crypto.randomBytes(16).toString('hex')
}

export function generateHmac(data: string, secret: string) {
  return crypto
    .createHmac('sha256', secret)
    .update(data, 'utf8')
    .digest('base64')
}

export function verifyHmac(
  data: string,
  signature: string,
  secret: string
): boolean {
  const hmac = generateHmac(data, secret)
  return crypto.timingSafeEqual(
    Buffer.from(hmac),
    Buffer.from(signature)
  )
}

export function verifyShopifyToken(
  token: string,
  apiKey: string
): { shop: string; iat: number; exp: number } | null {
  try {
    const decoded = jwt.decode(token, { complete: true })
    if (!decoded) return null

    const payload = decoded.payload as any
    return {
      shop: payload.dest?.replace('https://', '').replace('/admin', '') || '',
      iat: payload.iat,
      exp: payload.exp,
    }
  } catch {
    return null
  }
}

export function createSessionToken(
  shop: string,
  accessToken: string
): string {
  return jwt.sign(
    { shop, accessToken },
    process.env.SHOPIFY_API_SECRET!,
    { expiresIn: '24h' }
  )
}

export function verifySessionToken(token: string): {
  shop: string
  accessToken: string
} | null {
  try {
    const decoded = jwt.verify(token, process.env.SHOPIFY_API_SECRET!)
    return decoded as { shop: string; accessToken: string }
  } catch {
    return null
  }
}

import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { verifyShopifyToken, createSessionToken, verifyHmac } from '@/lib/shopify-auth'

export async function POST(request: NextRequest) {
  try {
    const { shop, token, hmac } = await request.json()

    if (!shop || !token) {
      return NextResponse.json(
        { error: 'Missing shop or token' },
        { status: 400 }
      )
    }

    // Verify the token signature
    const decoded = verifyShopifyToken(token, process.env.NEXT_PUBLIC_SHOPIFY_API_KEY!)
    if (!decoded) {
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      )
    }

    // Store the access token in Supabase
    const supabase = await createClient()
    
    const { error } = await supabase
      .from('shop_tokens')
      .upsert(
        {
          shop_id: shop,
          access_token: token,
        },
        { onConflict: 'shop_id' }
      )

    if (error) {
      console.error('Error storing token:', error)
      return NextResponse.json(
        { error: 'Failed to store token' },
        { status: 500 }
      )
    }

    // Create a session token
    const sessionToken = createSessionToken(shop, token)

    const response = NextResponse.json({ success: true, sessionToken })
    response.cookies.set('shopify_session', sessionToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 86400, // 24 hours
    })

    return response
  } catch (error) {
    console.error('Auth callback error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

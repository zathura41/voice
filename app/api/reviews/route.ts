import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { verifySessionToken } from '@/lib/shopify-auth'

export async function GET(request: NextRequest) {
  try {
    const sessionToken = request.cookies.get('shopify_session')?.value
    if (!sessionToken) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const session = verifySessionToken(sessionToken)
    if (!session) {
      return NextResponse.json(
        { error: 'Invalid session' },
        { status: 401 }
      )
    }

    const supabase = await createClient()
    
    // Set shop_id for RLS policies
    await supabase.rpc('set_app_shop_id', { shop_id: session.shop })

    const { data: reviews, error } = await supabase
      .from('reviews')
      .select('*')
      .eq('shop_id', session.shop)
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching reviews:', error)
      return NextResponse.json(
        { error: 'Failed to fetch reviews' },
        { status: 500 }
      )
    }

    return NextResponse.json({ reviews })
  } catch (error) {
    console.error('Get reviews error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const sessionToken = request.cookies.get('shopify_session')?.value
    if (!sessionToken) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const session = verifySessionToken(sessionToken)
    if (!session) {
      return NextResponse.json(
        { error: 'Invalid session' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const supabase = await createClient()

    await supabase.rpc('set_app_shop_id', { shop_id: session.shop })

    const { data, error } = await supabase
      .from('reviews')
      .insert({
        shop_id: session.shop,
        product_id: body.productId,
        product_title: body.productTitle,
        customer_name: body.customerName,
        customer_email: body.customerEmail,
        rating: body.rating,
        title: body.title,
        body: body.body,
        source: body.source || 'shopify_native',
        status: body.status || 'pending',
      })
      .select()

    if (error) {
      console.error('Error creating review:', error)
      return NextResponse.json(
        { error: 'Failed to create review' },
        { status: 500 }
      )
    }

    return NextResponse.json({ review: data?.[0] }, { status: 201 })
  } catch (error) {
    console.error('Create review error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const { shopId, productId, productTitle, customerName, customerEmail, rating, title, body: reviewBody } =
      body

    if (!shopId || !productId || !customerName || !customerEmail || !rating || !title || !reviewBody) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const supabase = await createClient()

    const { data, error } = await supabase
      .from('public_reviews')
      .insert({
        shop_id: shopId,
        product_id: productId,
        customer_name: customerName,
        customer_email: customerEmail,
        rating: parseInt(rating),
        title,
        body: reviewBody,
      })
      .select()

    if (error) {
      console.error('Error creating public review:', error)
      return NextResponse.json(
        { error: 'Failed to create review' },
        { status: 500 }
      )
    }

    return NextResponse.json({ review: data?.[0] }, { status: 201 })
  } catch (error) {
    console.error('Create public review error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const shopId = request.nextUrl.searchParams.get('shop_id')
    const productId = request.nextUrl.searchParams.get('product_id')

    if (!shopId || !productId) {
      return NextResponse.json(
        { error: 'Missing shop_id or product_id' },
        { status: 400 }
      )
    }

    const supabase = await createClient()

    const { data: reviews, error } = await supabase
      .from('public_reviews')
      .select('*')
      .eq('shop_id', shopId)
      .eq('product_id', productId)
      .eq('is_enabled', true)
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching public reviews:', error)
      return NextResponse.json(
        { error: 'Failed to fetch reviews' },
        { status: 500 }
      )
    }

    return NextResponse.json({ reviews })
  } catch (error) {
    console.error('Get public reviews error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

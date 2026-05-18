export interface Review {
  id: string
  shop_id: string
  product_id: string
  product_title: string
  customer_name: string
  customer_email: string
  rating: number
  title: string
  body: string
  source: 'public_form' | 'shopify_native'
  status: 'pending' | 'approved' | 'rejected'
  is_enabled: boolean
  created_at: string
  updated_at: string
}

export interface PublicReview {
  id: string
  shop_id: string
  product_id: string
  customer_name: string
  customer_email: string
  rating: number
  title: string
  body: string
  status: 'pending' | 'approved' | 'rejected'
  is_enabled: boolean
  created_at: string
}

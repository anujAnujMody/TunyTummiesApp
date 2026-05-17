export type Role = 'parent' | 'admin' | 'kitchen' | 'delivery'

export type SchoolStatus = 'approved' | 'pending' | 'rejected'
export type SubscriptionStatus = 'active' | 'paused' | 'cancelled' | 'expired'
export type OrderStatus = 'pending' | 'prepared' | 'out_for_delivery' | 'delivered' | 'skipped'
export type ReferralStatus = 'pending' | 'completed' | 'cancelled'

export interface Profile {
  id: string
  phone: string
  email: string | null
  full_name: string
  role: Role
  referral_code: string
  created_at: string
}

export interface Kid {
  id: string
  parent_id: string
  name: string
  age: number
  school_id: string
  dietary_notes: string | null
  created_at: string
}

export interface School {
  id: string
  name: string
  address: string
  area: string
  status: SchoolStatus
  is_active: boolean
  created_by: string | null
  created_at: string
}

export interface MealPlan {
  id: string
  name: string
  description: string
  price_weekly: number
  price_monthly: number
  meals_per_week: number
  is_active: boolean
  updated_at: string
  updated_by: string | null
}

export interface Subscription {
  id: string
  parent_id: string
  kid_id: string
  plan_id: string
  razorpay_subscription_id: string | null
  status: SubscriptionStatus
  start_date: string
  end_date: string | null
  created_at: string
}

export interface Order {
  id: string
  subscription_id: string
  kid_id: string
  delivery_date: string
  status: OrderStatus
  meal_description: string
  created_at: string
}

export interface SkipRequest {
  id: string
  parent_id: string
  kid_id: string
  order_id: string
  date: string
  reason: string | null
  created_at: string
}

export interface Referral {
  id: string
  referrer_id: string
  referred_id: string
  referral_code: string
  school_id: string | null
  reward_amount: number
  status: ReferralStatus
  created_at: string
}

export interface Notification {
  id: string
  user_id: string
  title: string
  body: string
  data: Record<string, any> | null
  sent_at: string
  read_at: string | null
}

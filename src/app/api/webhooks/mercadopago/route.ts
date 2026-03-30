import { createAdminClient } from '@/lib/supabase/admin'
import { NextResponse } from 'next/server'
import { Payment } from 'mercadopago'
import { mpClient } from '@/lib/mercadopago'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { searchParams } = new URL(request.url)
    
    // Mercado Pago sends the ID in different places depending on the notification type
    const type = body.type || searchParams.get('type')
    const dataId = body.data?.id || searchParams.get('data.id')

    if (type === 'payment') {
        const payment = new Payment(mpClient)
        const paymentData = await payment.get({ id: dataId })
        
        const purchaseId = paymentData.external_reference
        const status = paymentData.status // approved, rejected, etc.

        if (purchaseId && status === 'approved') {
            const adminSupabase = createAdminClient()

            // 1. Try to find the purchase record
            const { data: purchase } = await adminSupabase
              .from('purchases')
              .update({ status: 'approved', mp_payment_id: String(dataId) })
              .eq('id', purchaseId)
              .select()
              .single()

            if (purchase) {
                // 2. Grant access to user
                await adminSupabase.from('course_access').upsert({
                    user_id: purchase.user_id,
                    course_id: purchase.course_id
                })
            } else {
                // Fallback for demo if purchase rec was not found (maybe manual ref was used)
                console.warn('Purchase record not found for ID:', purchaseId)
            }
        }
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('MP Webhook Error:', error)
    // Always return 200 to MP to avoid re-sends unless it's a critical retry-able error
    return NextResponse.json({ received: false }, { status: 200 })
  }
}

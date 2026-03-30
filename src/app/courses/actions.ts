'use server'

import { createClient } from '@/lib/supabase/server'
import { mpClient } from '@/lib/mercadopago'
import { Preference } from 'mercadopago'
import { redirect } from 'next/navigation'

export async function createCheckoutPreference(courseId: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login?next=/courses/' + courseId)
  }

  // Get course details from DB
  const { data: course } = await supabase
    .from('courses')
    .select('*')
    .eq('id', courseId)
    .single()

  if (!course) {
    // In a real app we would use data from DB. For now we use the ID to simulate.
    // In production, we MUST validate the price from the DB.
  }

  // For demo/initial phase, if no DB record found, we use dummy data
  const dummyCourse = {
    id: courseId,
    title: 'Masterclass de Cocina Premium',
    price: 89,
  }

  const courseData = course || dummyCourse

  // Create purchase record (pending)
  const { data: purchase, error: pError } = await supabase
    .from('purchases')
    .insert({
      user_id: user.id,
      course_id: courseData.id,
      amount: courseData.price,
      status: 'pending'
    })
    .select()
    .single()

  if (pError) {
      console.error('Purchase Error:', pError)
      // If table doesn't exist yet, we can't save it, but we can still proceed for demo purposes
  }

  const preference = new Preference(mpClient)

  try {
    const result = await preference.create({
      body: {
        items: [
          {
            id: courseData.id,
            title: courseData.title,
            unit_price: Number(courseData.price),
            quantity: 1,
            currency_id: 'ARS',
          }
        ],
        back_urls: {
          success: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/my-courses?status=success`,
          failure: `${process.env.NEXT_PUBLIC_APP_URL}/courses/${courseId}?status=failure`,
          pending: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/my-courses?status=pending`,
        },
        auto_return: 'approved',
        notification_url: `${process.env.NEXT_PUBLIC_APP_URL}/api/webhooks/mercadopago`,
        external_reference: purchase?.id || courseData.id,
      }
    })

    if (result.init_point) {
      redirect(result.init_point)
    }
  } catch (err) {
    console.error('MP Preference Error:', err)
    throw new Error('No se pudo crear la preferencia de pago')
  }
}

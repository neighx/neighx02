import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

export async function POST(request: NextRequest) {
  try {
    const { menuTitle, menuPrice, profileName, bookingData } = await request.json();

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'jpy',
            product_data: {
              name: `${profileName} - ${menuTitle}`,
              description: `予約日時: ${bookingData.date} ${bookingData.time}`,
            },
            unit_amount: menuPrice,
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/booking-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/`,
      metadata: {
        profile_id: bookingData.profile_id,
        user_id: bookingData.user_id,
        user_name: bookingData.user_name,
        date: bookingData.date,
        time: bookingData.time,
      },
    });

    const { error } = await supabase.from('bookings').insert([
      {
        profile_id: bookingData.profile_id,
        user_id: bookingData.user_id,
        user_name: bookingData.user_name,
        date: bookingData.date,
        time: bookingData.time,
        stripe_session_id: session.id,
        payment_status: 'pending',
        status: 'pending',
      },
    ]);

    if (error) {
      console.error('Booking creation error:', error);
      throw error;
    }

    return NextResponse.json({ url: session.url });
  } catch (error: any) {
    console.error('Stripe checkout error:', error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}

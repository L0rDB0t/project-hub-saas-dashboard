'use server';

import { NextResponse } from 'next/server';
import { supabaseServerClient } from '../../../../lib/supabase/server';
import Stripe from 'stripe';
import { STRIPE_SECRET_KEY, STRIPE_PRODUCT_ID } from '../../../../lib/stripe';

const stripe = new Stripe(STRIPE_SECRET_KEY, {
  apiVersion: '2022-11-15',
});

export async function POST(request) {
  const session = await supabaseServerClient.auth.getSessionFromUrl(request.url);

  if (!session) {
    return new Response('Unauthorized', { status: 401 });
  }

  const checkoutSession = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items: [
      {
        price_data: {
          currency: 'usd',
          product: STRIPE_PRODUCT_ID,
          unit_amount: 990,
        },
        quantity: 1,
      },
    ],
    mode: 'payment',
    success_url: `${request.url.origin}/dashboard`,
    cancel_url: `${request.url.origin}/dashboard`,
  });

  return new Response(JSON.stringify({ url: checkoutSession.url }), {
    headers: {
      'Content-Type': 'application/json',
    },
  });
}
'use server';

import { NextResponse, NextRequest } from 'next/server';
// Cambiamos el nombre de la importación para que coincida con tu archivo lib
import { createClient } from '@/lib/supabase/server'; 
import Stripe from 'stripe';
import { STRIPE_SECRET_KEY, STRIPE_PRODUCT_ID } from '@/lib/stripe';

// Dejamos que Stripe use la versión por defecto de la librería para evitar conflictos
const stripe = new Stripe(STRIPE_SECRET_KEY, {
  apiVersion: '2025-01-27.clover' as any, 
});

export async function POST(request: NextRequest) {
  const supabase = await createClient();

  // Obtenemos la sesión del usuario actual de forma segura
  const { data: { session } } = await supabase.auth.getSession();

  if (!session) {
    return new NextResponse('Unauthorized', { status: 401 });
  }

  try {
    const checkoutSession = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price: STRIPE_PRODUCT_ID, // Asegúrate de que esto sea un Price ID de Stripe (prod_... o price_...)
          quantity: 1,
        },
      ],
      mode: 'subscription',
      success_url: `${request.nextUrl.origin}/dashboard?success=true`,
      cancel_url: `${request.nextUrl.origin}/dashboard?canceled=true`,
      customer_email: session.user.email,
      metadata: {
        userId: session.user.id,
      },
    });

    return NextResponse.json({ url: checkoutSession.url });
  } catch (error: any) {
    console.error('Stripe Error:', error);
    return new NextResponse(error.message, { status: 500 });
  }
}
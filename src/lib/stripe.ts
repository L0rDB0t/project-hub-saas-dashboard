import Stripe from 'stripe';

// Export environment variables with proper type checking
export const STRIPE_SECRET_KEY = process.env.STRIPE_SECRET_KEY as string;
export const STRIPE_PRODUCT_ID = process.env.STRIPE_PRODUCT_ID as string;

// Validate that required environment variables are present
if (!STRIPE_SECRET_KEY) {
  throw new Error('STRIPE_SECRET_KEY is not defined in environment variables');
}

if (!STRIPE_PRODUCT_ID) {
  throw new Error('STRIPE_PRODUCT_ID is not defined in environment variables');
}

// Initialize and export Stripe instance with the correct API version
export const stripe = new Stripe(STRIPE_SECRET_KEY, {
  apiVersion: '2026-01-28.clover',
  typescript: true,
});
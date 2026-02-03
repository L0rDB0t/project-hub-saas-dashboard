# ProjectHub | Advanced SaaS Boilerplate

ProjectHub is a high-performance SaaS starter kit designed for modern web applications. It leverages Next.js 16 to provide a robust, scalable, and secure foundation for digital products. This boilerplate prioritizes developer experience and production readiness, offering a clean architecture and comprehensive integrations.

---

## Technical Stack

The project is built with an industry-standard technology stack:

- **Framework**: Next.js 16 (App Router)
    - Server Components for optimal performance and SEO.
    - Server Actions for efficient data mutations.
- **Database & Authentication**: Supabase (PostgreSQL, Auth)
    - Secure user authentication via Supabase Auth.
    - Persistent user sessions managed through Supabase SSR.
- **Payments & Subscriptions**: Stripe SDK
    - Integration for managing product tiers and subscriptions.
    - Secure handling of payment flows and status synchronization.
- **Styling**: Tailwind CSS
    - Utility-first CSS framework for rapid UI development.
    - Professional icon set provided by Lucide-React.
- **Language**: TypeScript
    - Full type safety across the application.

---

## Core Features and Architecture

- **Server-Side Authentication**: Implements robust user authentication with Supabase SSR, ensuring secure session management.
- **Automated User Provisioning**: Utilizes PostgreSQL database triggers to initialize user profiles in the database upon successful sign-up.
- **Dynamic Subscription Management**: Complete integration with Stripe for handling subscription tiers. The UI adapts based on the subscription_status retrieved from the server.
- **Optimized UI/UX**: Presents a clean, professional, and responsive dark mode interface focused on user productivity.
- **Environment Management**: Securely manages API keys and sensitive configurations using .env.local compliant with Next.js best practices.

---

## Installation and Setup

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation Steps

1. **Clone the Repository**:
   ```bash
   git clone [https://github.com/your-username/projecthub.git](https://github.com/your-username/projecthub.git)
   cd projecthub
Install Dependencies:

Bash
npm install
Environment Variables: Create a .env.local file in the root directory:

Fragmento de código
NEXT_PUBLIC_SUPABASE_URL=YOUR_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
STRIPE_SECRET_KEY=YOUR_STRIPE_SECRET_KEY
STRIPE_PRODUCT_ID=YOUR_STRIPE_PRODUCT_ID
Database Configuration: Execute the following SQL in your Supabase SQL Editor to initialize the database:

SQL
CREATE TABLE public.profiles (
    id uuid REFERENCES auth.users ON DELETE CASCADE NOT NULL PRIMARY KEY,
    full_name text,
    avatar_url text,
    projects_used integer DEFAULT 0,
    subscription_status text DEFAULT 'free'
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public profiles are viewable by everyone." ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Users can insert their own profile." ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Users can update own profile." ON public.profiles FOR UPDATE USING (auth.uid() = id);

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, avatar_url, projects_used, subscription_status)
  VALUES (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'avatar_url', 0, 'free');
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
Start Development Server:

Bash
npm run dev
The application will be available at http://localhost:3000.

License
This project is licensed under the MIT License.
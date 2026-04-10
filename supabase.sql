-- AutoLux Market Complete Supabase Schema

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Profiles Table
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  display_name TEXT,
  avatar_url TEXT,
  role TEXT DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Vehicles Table
CREATE TABLE public.vehicles (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  make TEXT NOT NULL,
  model TEXT NOT NULL,
  year INTEGER NOT NULL,
  trim TEXT,
  price NUMERIC NOT NULL,
  original_price NUMERIC,
  mileage INTEGER NOT NULL,
  fuel_type TEXT NOT NULL,
  transmission TEXT NOT NULL,
  body_type TEXT NOT NULL,
  seller_type TEXT DEFAULT 'Dealer' CHECK (seller_type IN ('Dealer', 'Private')),
  location TEXT NOT NULL,
  images TEXT[] DEFAULT array[]::TEXT[],
  is_new_arrival BOOLEAN DEFAULT FALSE,
  is_price_reduced BOOLEAN DEFAULT FALSE,
  features TEXT[] DEFAULT array[]::TEXT[],
  specs JSONB DEFAULT '{}'::JSONB,
  seller_id UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Saved Vehicles Table
CREATE TABLE public.saved_vehicles (
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  vehicle_id UUID REFERENCES public.vehicles(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (user_id, vehicle_id)
);

-- 4. Chats Table
CREATE TABLE public.chats (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  vehicle_id UUID REFERENCES public.vehicles(id) ON DELETE CASCADE,
  buyer_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  seller_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(vehicle_id, buyer_id)
);

-- 5. Messages Table
CREATE TABLE public.messages (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  chat_id UUID REFERENCES public.chats(id) ON DELETE CASCADE,
  sender_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS (Row Level Security)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vehicles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.saved_vehicles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chats ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;

-- Profiles RLS
CREATE POLICY "Public profiles are viewable by everyone." ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Users can insert their own profile." ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Users can update own profile." ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- Vehicles RLS
CREATE POLICY "Vehicles are viewable by everyone." ON public.vehicles FOR SELECT USING (true);
CREATE POLICY "Only admins or sellers can insert/update vehicles" ON public.vehicles
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles WHERE id = auth.uid() AND (role = 'admin' OR id = vehicles.seller_id)
    )
  );

-- Saved Vehicles RLS
CREATE POLICY "Users can see their own saved vehicles." ON public.saved_vehicles FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own saved vehicles." ON public.saved_vehicles FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can delete their own saved vehicles." ON public.saved_vehicles FOR DELETE USING (auth.uid() = user_id);

-- Chats RLS
CREATE POLICY "Users can view chats they are part of." ON public.chats FOR SELECT
  USING (auth.uid() = buyer_id OR auth.uid() = seller_id);
CREATE POLICY "Users can create chats if they are the buyer." ON public.chats FOR INSERT
  WITH CHECK (auth.uid() = buyer_id);

-- Messages RLS
CREATE POLICY "Users can view messages in their chats." ON public.messages FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.chats 
      WHERE chats.id = messages.chat_id AND (chats.buyer_id = auth.uid() OR chats.seller_id = auth.uid())
    )
  );

CREATE POLICY "Users can insert messages in their chats." ON public.messages FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.chats 
      WHERE chats.id = messages.chat_id AND (chats.buyer_id = auth.uid() OR chats.seller_id = auth.uid())
    ) AND auth.uid() = sender_id
  );

-- Enable Supabase Realtime for Chats and Messages
ALTER PUBLICATION supabase_realtime ADD TABLE chats;
ALTER PUBLICATION supabase_realtime ADD TABLE messages;

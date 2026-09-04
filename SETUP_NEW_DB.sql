-- COMPLETE SETUP SCRIPT FOR NEW SUPABASE PROJECT
-- Run this entire script in the SQL Editor of your new Supabase project.

-- 1. Clean up (just in case)
DROP TYPE IF EXISTS public.app_role CASCADE;
DROP TABLE IF EXISTS public.user_roles CASCADE;
DROP TABLE IF EXISTS public.patient_profiles CASCADE;
DROP TABLE IF EXISTS public.hospital_profiles CASCADE;

-- 2. Create Roles Enum
CREATE TYPE public.app_role AS ENUM ('patient', 'hospital', 'admin');

-- 3. Create User Roles Table
CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role public.app_role NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(user_id, role)
);
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- 4. Create Patient Profiles Table
CREATE TABLE public.patient_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  phone TEXT,
  date_of_birth DATE,
  gender TEXT,
  blood_group TEXT,
  address TEXT,
  city TEXT,
  state TEXT,
  pincode TEXT,
  emergency_contact_name TEXT,
  emergency_contact_phone TEXT,
  medical_history TEXT,
  allergies TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);
ALTER TABLE public.patient_profiles ENABLE ROW LEVEL SECURITY;

-- 5. Create Hospital Profiles Table
CREATE TABLE public.hospital_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE NOT NULL,
  hospital_name TEXT NOT NULL,
  registration_number TEXT UNIQUE NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  website TEXT,
  description TEXT,
  specialties TEXT[],
  facilities TEXT[],
  address TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  pincode TEXT NOT NULL,
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  total_beds INTEGER,
  available_beds INTEGER,
  emergency_services BOOLEAN DEFAULT true,
  ambulance_services BOOLEAN DEFAULT false,
  consultation_fee INTEGER,
  logo_url TEXT,
  images TEXT[],
  timings JSONB,
  verified BOOLEAN DEFAULT false,
  rating DECIMAL(2, 1) DEFAULT 0,
  total_reviews INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);
ALTER TABLE public.hospital_profiles ENABLE ROW LEVEL SECURITY;

-- 6. Create Helper Function for Role Check
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role public.app_role)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = _role
  )
$$;

-- 7. RLS Policies

-- User Roles Policies
CREATE POLICY "Users can view their own roles" ON public.user_roles FOR SELECT USING (auth.uid() = user_id);

-- Patient Profile Policies
CREATE POLICY "Patients can view their own profile" ON public.patient_profiles FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Patients can update their own profile" ON public.patient_profiles FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Patients can insert their own profile" ON public.patient_profiles FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Hospitals can view patient profiles" ON public.patient_profiles FOR SELECT USING (public.has_role(auth.uid(), 'hospital'));

-- Hospital Profile Policies
CREATE POLICY "Everyone can view verified hospital profiles" ON public.hospital_profiles FOR SELECT USING (verified = true OR auth.uid() = user_id);
CREATE POLICY "Hospitals can update their own profile" ON public.hospital_profiles FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Hospitals can insert their own profile" ON public.hospital_profiles FOR INSERT WITH CHECK (auth.uid() = user_id);

-- 8. Triggers for 'updated_at'
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public;

CREATE TRIGGER update_patient_profiles_updated_at BEFORE UPDATE ON public.patient_profiles FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_hospital_profiles_updated_at BEFORE UPDATE ON public.hospital_profiles FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- 9. CRITICAL: Trigger for New User Creation (Corrected Logic)
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  user_role TEXT;
  meta_data JSONB;
BEGIN
  meta_data := NEW.raw_user_meta_data;
  user_role := meta_data->>'role';

  IF user_role IS NOT NULL THEN
    INSERT INTO public.user_roles (user_id, role)
    VALUES (NEW.id, user_role::public.app_role);
  END IF;

  IF user_role = 'patient' THEN
    INSERT INTO public.patient_profiles (user_id, full_name, phone)
    VALUES (NEW.id, COALESCE(meta_data->>'full_name', 'Unknown User'), meta_data->>'phone');
  
  ELSIF user_role = 'hospital' THEN
    INSERT INTO public.hospital_profiles (user_id, email, hospital_name, registration_number, phone, address, city, state, pincode)
    VALUES (
      NEW.id,
      NEW.email,
      COALESCE(meta_data->>'hospital_name', 'Unknown Hospital'),
      COALESCE(meta_data->>'registration_number', 'PENDING-' || NEW.id),
      COALESCE(meta_data->>'phone', ''),
      COALESCE(meta_data->>'address', ''),
      COALESCE(meta_data->>'city', ''),
      COALESCE(meta_data->>'state', ''),
      COALESCE(meta_data->>'pincode', '')
    );
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

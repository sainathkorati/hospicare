-- Database Fix for Profile Creation

-- 1. Create the function that handles new user creation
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
  -- Get metadata and role
  meta_data := NEW.raw_user_meta_data;
  user_role := meta_data->>'role';

  -- Insert into user_roles
  IF user_role IS NOT NULL THEN
    INSERT INTO public.user_roles (user_id, role)
    VALUES (NEW.id, user_role::public.app_role);
  END IF;

  -- Insert into specific profile tables based on role
  IF user_role = 'patient' THEN
    INSERT INTO public.patient_profiles (
      user_id,
      full_name,
      phone
    ) VALUES (
      NEW.id,
      COALESCE(meta_data->>'full_name', 'Unknown User'),
      meta_data->>'phone'
    );
  
  ELSIF user_role = 'hospital' THEN
    INSERT INTO public.hospital_profiles (
      user_id,
      email,
      hospital_name,
      registration_number,
      phone,
      address,
      city,
      state,
      pincode
    ) VALUES (
      NEW.id,
      NEW.email,
      COALESCE(meta_data->>'hospital_name', 'Unknown Hospital'),
      COALESCE(meta_data->>'registration_number', 'PENDING-' || NEW.id), -- Fallback to avoid unique constraint if empty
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

-- 2. Ensure the trigger is set
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

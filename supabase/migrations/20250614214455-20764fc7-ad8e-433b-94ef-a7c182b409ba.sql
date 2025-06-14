
-- Fix critical RLS policy gap: Add missing DELETE policy for profiles table
CREATE POLICY "Users can delete their own profile" 
  ON public.profiles 
  FOR DELETE 
  USING (auth.uid() = id);

-- Strengthen data validation by adding length constraints to text fields
ALTER TABLE public.profiles 
  ADD CONSTRAINT profiles_full_name_length CHECK (char_length(full_name) <= 100),
  ADD CONSTRAINT profiles_email_length CHECK (char_length(email) <= 254);

-- Make user_id columns non-nullable where they reference auth.users
-- Note: The profiles.id already references auth.users properly, but let's ensure it's not nullable
ALTER TABLE public.profiles 
  ALTER COLUMN id SET NOT NULL;

-- Add updated_at trigger for profiles table to track changes
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_profiles_updated_at 
  BEFORE UPDATE ON public.profiles 
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

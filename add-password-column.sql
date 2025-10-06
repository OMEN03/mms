-- Migration script to add password column to existing users table
-- Run this in your Supabase SQL editor

-- Add password column to users table
ALTER TABLE public.users ADD COLUMN IF NOT EXISTS password VARCHAR(255);

-- Update existing users with default password 'admin123'
UPDATE public.users SET password = 'admin123' WHERE password IS NULL OR password = '';

-- Make password column NOT NULL after setting default values
ALTER TABLE public.users ALTER COLUMN password SET NOT NULL;
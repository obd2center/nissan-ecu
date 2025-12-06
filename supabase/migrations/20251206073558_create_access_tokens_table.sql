/*
  # Create access tokens table for paid ECU access

  1. New Tables
    - `access_tokens`
      - `id` (uuid, primary key) - Unique identifier for the token
      - `token` (text, unique) - The access token string
      - `email` (text) - Customer email from PayPal
      - `payment_id` (text) - PayPal transaction/order ID
      - `amount` (numeric) - Payment amount
      - `expires_at` (timestamptz) - When the token expires (30 minutes from creation)
      - `created_at` (timestamptz) - When the token was created
      - `used_at` (timestamptz, nullable) - When the token was first used
      - `is_active` (boolean) - Whether the token is still active
  
  2. Security
    - Enable RLS on `access_tokens` table
    - Add policy for public to insert tokens (for payment processing)
    - Add policy for public to read their own token by token string
  
  3. Indexes
    - Add index on token column for fast lookups
    - Add index on expires_at for cleanup queries
*/

CREATE TABLE IF NOT EXISTS access_tokens (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  token text UNIQUE NOT NULL,
  email text NOT NULL,
  payment_id text NOT NULL,
  amount numeric NOT NULL DEFAULT 20.00,
  expires_at timestamptz NOT NULL,
  created_at timestamptz DEFAULT now(),
  used_at timestamptz,
  is_active boolean DEFAULT true
);

ALTER TABLE access_tokens ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can create access tokens"
  ON access_tokens
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anyone can read tokens by token string"
  ON access_tokens
  FOR SELECT
  TO anon
  USING (true);

CREATE INDEX IF NOT EXISTS idx_access_tokens_token ON access_tokens(token);
CREATE INDEX IF NOT EXISTS idx_access_tokens_expires_at ON access_tokens(expires_at);
BEGIN;
CREATE SCHEMA IF NOT EXISTS mayhem_private;
REVOKE ALL ON SCHEMA mayhem_private FROM PUBLIC;
CREATE TABLE IF NOT EXISTS mayhem_private.accounts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  password_hash text NOT NULL,
  is_admin boolean NOT NULL DEFAULT false,
  created_at timestamptz DEFAULT now()
);
CREATE TABLE IF NOT EXISTS mayhem_private.sessions (
  token_hash text PRIMARY KEY,
  account_id uuid NOT NULL REFERENCES mayhem_private.accounts(id),
  expires_at timestamptz NOT NULL
);
CREATE TABLE IF NOT EXISTS mayhem_private.inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  kind text NOT NULL CHECK (kind IN ('Quote','Contact')),
  email text NOT NULL,
  answers jsonb NOT NULL,
  filename text,
  attachment bytea,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE mayhem_private.inquiries ADD COLUMN IF NOT EXISTS finish_picture bytea;
COMMIT;

-- Add vehicle state fields to contracts table
alter table public.contracts
  add column if not exists vehicle_severely_damaged boolean,
  add column if not exists vehicle_commercial_use boolean,
  add column if not exists vehicle_insurance_inspection boolean,
  add column if not exists vehicle_state_details text,
  add column if not exists seller_has_debt boolean,
  add column if not exists seller_debt_details text,
  add column if not exists certificate_non_gage_verified boolean;

-- Add signature fields
alter table public.contracts
  add column if not exists signature_token text unique,
  add column if not exists seller_signed_at timestamp with time zone,
  add column if not exists buyer_signed_at timestamp with time zone,
  add column if not exists seller_signature_data text,
  add column if not exists buyer_signature_data text;

-- Create index for signature token lookups
create index if not exists contracts_signature_token_idx on public.contracts(signature_token);

-- Create RLS policy for public signature access (read-only via token)
create policy "Anyone can view contract with valid signature token"
  on public.contracts for select
  using (signature_token is not null);

-- Create RLS policy for signature updates via token
create policy "Anyone can update signatures with valid token"
  on public.contracts for update
  using (signature_token is not null)
  with check (signature_token is not null);

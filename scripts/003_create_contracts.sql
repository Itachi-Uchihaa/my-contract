-- Create contract_type enum
create type contract_type as enum ('vehicle', 'valuable_item');

-- Create contract_status enum
create type contract_status as enum ('draft', 'completed', 'archived');

-- Create contracts table
create table if not exists public.contracts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  contract_type contract_type not null,
  status contract_status not null default 'draft',
  
  -- Seller information
  seller_name text not null,
  seller_address text not null,
  seller_id_number text not null,
  
  -- Buyer information
  buyer_name text not null,
  buyer_address text not null,
  buyer_id_number text not null,
  
  -- Item details
  item_description text not null,
  item_value numeric(10, 2) not null,
  
  -- Vehicle specific (nullable for non-vehicle contracts)
  vehicle_make text,
  vehicle_model text,
  vehicle_year integer,
  vehicle_vin text,
  vehicle_mileage integer,
  
  -- Contract details
  sale_date date not null,
  payment_method text not null,
  additional_terms text,
  
  -- Document storage
  document_url text,
  
  -- Timestamps
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.contracts enable row level security;

-- RLS Policies for contracts
create policy "Users can view their own contracts"
  on public.contracts for select
  using (auth.uid() = user_id);

create policy "Users can insert their own contracts"
  on public.contracts for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own contracts"
  on public.contracts for update
  using (auth.uid() = user_id);

create policy "Users can delete their own contracts"
  on public.contracts for delete
  using (auth.uid() = user_id);

-- Create index for faster queries
create index contracts_user_id_idx on public.contracts(user_id);
create index contracts_status_idx on public.contracts(status);
create index contracts_created_at_idx on public.contracts(created_at desc);

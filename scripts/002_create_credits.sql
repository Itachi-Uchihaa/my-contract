-- Create credits table
create table if not exists public.credits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  amount integer not null default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(user_id)
);

-- Enable RLS
alter table public.credits enable row level security;

-- RLS Policies for credits
create policy "Users can view their own credits"
  on public.credits for select
  using (auth.uid() = user_id);

create policy "Users can insert their own credits"
  on public.credits for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own credits"
  on public.credits for update
  using (auth.uid() = user_id);

-- Create trigger to auto-create credits on profile creation
create or replace function public.handle_new_user_credits()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.credits (user_id, amount)
  values (new.id, 0)
  on conflict (user_id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_profile_created on public.profiles;

create trigger on_profile_created
  after insert on public.profiles
  for each row
  execute function public.handle_new_user_credits();

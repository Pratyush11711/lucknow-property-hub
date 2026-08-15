-- Lucknow Property Hub: inquiries table schema DDL
-- Execute this script in your Supabase SQL Editor to create the table.

-- Create table to store contact inquiries and property walk-through requests
create table if not exists inquiries (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  name text not null,
  email text,
  phone text not null,
  type text not null, -- 'Buy Property', 'Sell Property', 'Rent or Lease', 'Property Resale', 'Commercial Space'
  message text,
  property text -- Optional: specific property listing name (e.g. 'The Emerald Villa')
);

-- Enable Row Level Security (RLS)
alter table inquiries enable row level security;

-- Create policy to allow public users to insert records (so the contact form can write rows)
create policy "Allow public inserts on inquiries" 
  on inquiries 
  for insert 
  with check (true);

-- Optional: Create policy to allow authenticated users to view records (so you can see them in your dashboard)
create policy "Allow authenticated selects on inquiries" 
  on inquiries 
  for select 
  using (auth.role() = 'authenticated');

-- ============================================================
-- Tourist Attraction Status Dashboard — Supabase SQL Schema
-- Run this in: Supabase Dashboard → SQL Editor → New Query
-- ============================================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Create attractions table
create table if not exists attractions (
  id          uuid primary key default uuid_generate_v4(),
  name        text not null,
  description text,
  image_url   text,
  status      boolean not null default true,
  entry_time  text,
  notes       text,
  updated_at  timestamptz not null default now()
);

-- Enable Row Level Security
alter table attractions enable row level security;

-- Public can read all attractions (no auth needed)
create policy "Public read attractions"
  on attractions for select
  using (true);

-- Only authenticated admins can insert/update/delete
create policy "Authenticated users can write attractions"
  on attractions for all
  using (auth.role() = 'authenticated');

-- ============================================================
-- Seed Data — 5 Sample Attractions
-- ============================================================

insert into attractions (name, description, image_url, status, entry_time, notes) values
(
  'Taj Mahal',
  'The Taj Mahal is an ivory-white marble mausoleum on the right bank of the river Yamuna in Agra, India. It is one of the Seven Wonders of the World and a UNESCO World Heritage Site.',
  'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=600&q=80',
  true,
  '6:00 AM – 6:30 PM (Closed on Fridays)',
  'Carry valid photo ID. Photography permitted in the garden area. No tripods allowed inside the main structure.'
),
(
  'Red Fort',
  'The Red Fort is a historic fortification in Old Delhi, India. Built in the 17th century by Mughal Emperor Shah Jahan, it is a UNESCO World Heritage Site.',
  'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600&q=80',
  true,
  '9:30 AM – 4:30 PM (Closed on Mondays)',
  'Light and Sound show available in evenings. Security check mandatory at entry gates.'
),
(
  'Qutub Minar',
  'Qutub Minar is a minaret and victory tower that forms part of the Qutb complex — a UNESCO World Heritage Site. It is the tallest brick minaret in the world.',
  'https://images.unsplash.com/photo-1548013146-72479768bada?w=600&q=80',
  false,
  'Temporarily Closed',
  'Site closed for restoration work. Expected to reopen in 60 days. Check official website for updates.'
),
(
  'India Gate',
  'India Gate is a war memorial located astride the Rajpath (now Kartavya Path) in New Delhi. It is dedicated to the 82,000 soldiers of the British Indian Army who died between 1914 and 1921.',
  'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600&q=80',
  true,
  'Open 24 hours',
  'Canopy area accessible from sunrise to 10 PM. Eternal flame visible at all times. Parking available nearby.'
),
(
  'Hawa Mahal',
  'Hawa Mahal, meaning Palace of Winds, is a palace in Jaipur, Rajasthan, India. It was built in 1799 by Maharaja Sawai Pratap Singh. The palace is made of red and pink sandstone.',
  'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=600&q=80',
  true,
  '9:00 AM – 5:00 PM',
  'Best viewed from the street in the morning light. Entry to inner chambers requires ticket purchase at gate.'
);

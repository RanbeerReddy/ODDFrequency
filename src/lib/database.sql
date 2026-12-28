-- Run as the project owner. Visitors can insert but cannot read raw signups or votes.
create table if not exists public.waitlist (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  product_id text null,
  created_at timestamptz not null default now(),
  constraint waitlist_email_format check (
    length(email) <= 320 and email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'
  )
);

create unique index if not exists unique_waitlist_general
on public.waitlist (email)
where product_id is null;

create unique index if not exists unique_waitlist_product
on public.waitlist (email, product_id)
where product_id is not null;

create index if not exists idx_waitlist_product_id
on public.waitlist (product_id);

alter table public.waitlist enable row level security;

revoke all on table public.waitlist from public, anon, authenticated;
grant insert (email, product_id) on table public.waitlist to anon, authenticated;

drop policy if exists "Allow public waitlist insert" on public.waitlist;
create policy "Allow public waitlist insert"
on public.waitlist
for insert
to anon, authenticated
with check (
  length(email) <= 320
  and email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'
);

drop policy if exists "Allow owner only waitlist select" on public.waitlist;

create table if not exists public.item_votes (
  id uuid primary key default gen_random_uuid(),
  item_id text not null,
  item_type text not null check (item_type in ('product', 'concept')),
  voter_token text not null check (length(voter_token) between 10 and 128),
  created_at timestamptz not null default now(),
  constraint unique_item_voter unique (item_id, voter_token)
);

create index if not exists idx_item_votes_token on public.item_votes (voter_token);

alter table public.item_votes enable row level security;

revoke all on table public.item_votes from public, anon, authenticated;
grant insert (item_id, item_type, voter_token) on table public.item_votes to anon, authenticated;

drop policy if exists "Allow anon insert vote" on public.item_votes;
create policy "Allow anon insert vote"
on public.item_votes
for insert
to anon, authenticated
with check (
  length(voter_token) between 10 and 128
  and item_type in ('product', 'concept')
  and length(item_id) between 1 and 64
);

-- This owner-run view exposes aggregate counts only.
create or replace view public.vote_counts
with (security_invoker = false)
as
select
  iv.item_id,
  iv.item_type,
  pg_catalog.count(*)::bigint as vote_count
from public.item_votes as iv
group by iv.item_id, iv.item_type;

revoke all on public.vote_counts from public, anon, authenticated;
grant select on public.vote_counts to anon, authenticated;

create or replace function public.get_vote_counts()
returns table (
  item_id text,
  item_type text,
  vote_count bigint
)
language sql stable
security definer
set search_path = ''
as $$
  select
    iv.item_id,
    iv.item_type,
    pg_catalog.count(*)::bigint as vote_count
  from public.item_votes as iv
  group by iv.item_id, iv.item_type;
$$;

revoke execute on function public.get_vote_counts() from public;
grant execute on function public.get_vote_counts() to anon, authenticated;

create or replace function public.get_my_voted_items(p_voter_token text)
returns table (item_id text)
language sql stable
security definer
set search_path = ''
as $
  select item_id from public.item_votes
  where pg_catalog.length(p_voter_token) between 10 and 128
    and voter_token = p_voter_token;
$;

revoke execute on function public.get_my_voted_items(text) from public;
grant execute on function public.get_my_voted_items(text) to anon, authenticated;

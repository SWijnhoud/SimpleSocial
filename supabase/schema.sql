-- Users & profiles
create table if not exists profiles (
  id uuid primary key references auth.users on delete cascade,
  display_name text,
  bio text,
  avatar_url text,
  is_private boolean default false,
  created_at timestamptz default now()
);

-- Posts
create type visibility as enum ('public','friends');

create table if not exists posts (
  id uuid primary key default gen_random_uuid(),
  author uuid not null references profiles(id) on delete cascade,
  content text,
  image_url text,
  visibility visibility default 'friends',
  created_at timestamptz default now()
);

-- Friendships (undirected, stored as two directed rows on accept)
create table if not exists friend_requests (
  id uuid primary key default gen_random_uuid(),
  from_user uuid not null references profiles(id) on delete cascade,
  to_user uuid not null references profiles(id) on delete cascade,
  created_at timestamptz default now(),
  unique(from_user, to_user)
);

create table if not exists friends (
  user_id uuid not null references profiles(id) on delete cascade,
  friend_id uuid not null references profiles(id) on delete cascade,
  created_at timestamptz default now(),
  primary key(user_id, friend_id)
);

-- Likes & comments (basic)
create table if not exists likes (
  user_id uuid not null references profiles(id) on delete cascade,
  post_id uuid not null references posts(id) on delete cascade,
  created_at timestamptz default now(),
  primary key(user_id, post_id)
);

create table if not exists comments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  post_id uuid not null references posts(id) on delete cascade,
  content text not null,
  created_at timestamptz default now()
);

-- Reports (moderation)
create table if not exists reports (
  id uuid primary key default gen_random_uuid(),
  reporter uuid references profiles(id),
  post_id uuid references posts(id),
  user_id uuid references profiles(id),
  reason text,
  created_at timestamptz default now()
);

-- Helpful views
create or replace view posts_view as
select
  p.id,
  p.content,
  p.image_url,
  p.visibility,
  p.created_at,
  p.author,
  pr.display_name as author_name,
  pr.avatar_url as author_avatar_url,
  (select count(*) from likes l where l.post_id = p.id) as like_count,
  (select count(*) from comments c where c.post_id = p.id) as comment_count
from posts p
join profiles pr on pr.id = p.author;

-- Feed RPC (friends + own + public from friends)
create or replace function get_feed()
returns setof posts_view
language sql stable security definer
as $$
  with me as (select auth.uid() as id),
  my_friends as (
    select friend_id as id from friends f join me on f.user_id = me.id
    union
    select user_id as id from friends f join me on f.friend_id = me.id
  )
  select pv.*
  from posts_view pv
  join me on true
  where pv.author = me.id
     or (pv.author in (select id from my_friends) and (pv.visibility = 'friends' or pv.visibility = 'public'))
  order by pv.created_at desc;
$$;

-- Friend helper RPCs
create or replace function get_friend_requests()
returns table(id uuid, from_user uuid, from_display_name text)
language sql stable security definer
as $$
  select fr.id, fr.from_user, p.display_name
  from friend_requests fr
  join profiles p on p.id = fr.from_user
  where fr.to_user = auth.uid();
$$;

create or replace function get_friends()
returns table(friend_id uuid, friend_display_name text)
language sql stable security definer
as $$
  with me as (select auth.uid() as id)
  select f.friend_id, p.display_name
  from friends f join me on f.user_id = me.id
  join profiles p on p.id = f.friend_id;
$$;

create or replace function accept_friend_request(request_id uuid)
returns void
language plpgsql security definer
as $$
begin
  insert into friends(user_id, friend_id)
    select to_user, from_user from friend_requests where id = request_id
    on conflict do nothing;
  insert into friends(user_id, friend_id)
    select from_user, to_user from friend_requests where id = request_id
    on conflict do nothing;
  delete from friend_requests where id = request_id;
end;
$$;

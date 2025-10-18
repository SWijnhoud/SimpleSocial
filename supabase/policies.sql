-- Enable RLS
alter table profiles enable row level security;
alter table posts enable row level security;
alter table friend_requests enable row level security;
alter table friends enable row level security;
alter table likes enable row level security;
alter table comments enable row level security;
alter table reports enable row level security;

-- Profiles policies
create policy "profiles_read_self_and_public"
  on profiles for select
  using (true);

create policy "profiles_update_self"
  on profiles for update
  using (auth.uid() = id);

create policy "profiles_insert_self"
  on profiles for insert
  with check (auth.uid() = id);

-- Posts policies
create policy "posts_select_public_or_friends_or_own"
  on posts for select
  using (
    visibility = 'public'
    or author = auth.uid()
    or exists (select 1 from friends f where ((f.user_id = author and f.friend_id = auth.uid()) or (f.friend_id = author and f.user_id = auth.uid())))
  );

create policy "posts_insert_author_is_user"
  on posts for insert
  with check (author = auth.uid());

create policy "posts_update_author_only"
  on posts for update
  using (author = auth.uid());

create policy "posts_delete_author_only"
  on posts for delete
  using (author = auth.uid());

-- Friend requests
create policy "friend_requests_insert_self_only"
  on friend_requests for insert
  with check (from_user = auth.uid());

create policy "friend_requests_select_to_self"
  on friend_requests for select
  using (to_user = auth.uid() or from_user = auth.uid());

create policy "friend_requests_delete_self"
  on friend_requests for delete
  using (to_user = auth.uid() or from_user = auth.uid());

-- Friends
create policy "friends_select_self"
  on friends for select
  using (user_id = auth.uid() or friend_id = auth.uid());

-- Likes
create policy "likes_crud_self"
  on likes for all
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

-- Comments
create policy "comments_crud_self"
  on comments for all
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

-- Reports
create policy "reports_insert_self"
  on reports for insert
  with check (reporter = auth.uid());

create policy "reports_select_self"
  on reports for select
  using (reporter = auth.uid());

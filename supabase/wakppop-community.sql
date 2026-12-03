-- Additive: leaves existing app tables and their permissions unchanged.
create table public.wakppop_posts (
 slug text primary key check (slug ~ '^[a-z0-9-]{1,80}$'),
 title jsonb not null, body jsonb not null,
 published boolean not null default false,
 created_at timestamptz not null default now()
);
create table public.wakppop_comments (
 id uuid primary key default gen_random_uuid(),
 topic text not null default 'requests',
 nickname text not null check(char_length(nickname) between 2 and 24),
 category text not null check(category in ('wax','squishy','slime','keycap','other')),
 body text not null check(char_length(body) between 5 and 1000),
 locale text not null check(locale in ('ko','en','ja')),
 status text not null default 'pending' check(status in ('pending','approved','rejected')),
 reply text,
 created_at timestamptz not null default now()
);
create index wakppop_comments_status_created on public.wakppop_comments(status,created_at desc);
alter table public.wakppop_posts enable row level security;
alter table public.wakppop_comments enable row level security;
revoke all on public.wakppop_posts,public.wakppop_comments from anon,authenticated;
grant select on public.wakppop_posts to anon,authenticated;
grant select(id,topic,nickname,category,body,locale,reply,created_at) on public.wakppop_comments to anon,authenticated;
create policy wakppop_published_posts on public.wakppop_posts for select to anon,authenticated using(published);
create policy wakppop_approved_comments on public.wakppop_comments for select to anon,authenticated using(status='approved');
create function public.submit_wakppop_comment(p_nickname text,p_category text,p_body text,p_locale text,p_topic text default 'requests') returns uuid
language plpgsql security definer set search_path = '' as $$
declare new_id uuid;
begin
 perform pg_advisory_xact_lock(7214031203);
 if p_topic <> 'requests' and not exists(select 1 from public.wakppop_posts where slug=p_topic and published) then raise exception 'INVALID_TOPIC'; end if;
 if char_length(btrim(p_nickname)) not between 2 and 24 or char_length(btrim(p_body)) not between 5 and 1000 or p_category not in ('wax','squishy','slime','keycap','other') or p_locale not in ('ko','en','ja') or p_nickname is null or p_body is null then raise exception 'INVALID_INPUT'; end if;
 if p_body ~* '(https?://|www\.)' then raise exception 'NO_LINKS'; end if;
 if (select count(*) from public.wakppop_comments where created_at > now()-interval '1 hour') >= 30 or (select count(*) from public.wakppop_comments where nickname=btrim(p_nickname) and created_at > now()-interval '1 hour') >= 3 or (select count(*) from public.wakppop_comments where status='pending') >= 500 then raise exception 'TRY_LATER'; end if;
 insert into public.wakppop_comments(topic,nickname,category,body,locale) values(p_topic,btrim(p_nickname),p_category,btrim(p_body),p_locale) returning id into new_id;
 return new_id;
end; $$;
revoke all on function public.submit_wakppop_comment(text,text,text,text,text) from public;
grant execute on function public.submit_wakppop_comment(text,text,text,text,text) to anon,authenticated;
insert into public.wakppop_posts(slug,title,body,published) values
('welcome', '{"ko":"왁뿌팝 이야기를 시작해요","en":"Welcome to Wakppop stories","ja":"ワップポップのお話を始めます"}', '{"ko":"여기는 왁뿌팝의 장난감과 소식을 소개하는 공간이에요. 만들고 있는 장난감, 새로운 놀이, 업데이트 이야기를 차근차근 전할게요.\n\n보고 싶은 왁뿌볼·말랑이·슬라임이 있나요? 아래 장난감 요청 게시판에 모양과 색, 듣고 싶은 소리를 알려주세요. 모든 제안을 구현할 수는 없지만, 다음 장난감을 기획할 때 참고할게요.","en":"This is a space for Wakppop toys and news. We will share toys in development, ways to play, and update stories.\n\nWhat wax balls, squishies or slimes would you like to see? Tell us the shapes, colors and sounds you imagine in the request board below. We cannot promise every idea, but your suggestions will help us plan future toys.","ja":"ここではワップポップのおもちゃやニュースを紹介します。制作中のおもちゃ、遊び方、アップデートのお話を少しずつお届けします。\n\nどんなワックスボール・スクイーズ・スライムで遊びたいですか？下のリクエスト掲示板に形や色、聴きたい音を教えてください。すべてのご提案を実現できるとは限りませんが、今後のおもちゃの企画に役立てます。"}', true);

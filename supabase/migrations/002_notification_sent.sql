-- บันทึกการส่งแจ้งเตือน (กันส่งซ้ำใน cron รายวัน)
create table if not exists public.notification_sent (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  subscription_id uuid references public.subscriptions(id) on delete cascade not null,
  billing_date date not null,
  sent_on date not null default current_date,
  unique (subscription_id, billing_date, sent_on)
);

create index if not exists notification_sent_user_id_idx on public.notification_sent(user_id);

alter table public.notification_sent enable row level security;

-- ผู้ใช้ดูประวัติของตัวเองได้ (optional)
create policy "notification_sent_select_own" on public.notification_sent
  for select using (auth.uid() = user_id);

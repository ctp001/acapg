-- Phòng lưu trữ APUSH: sổ ghi lượt chấm DBQ/LEQ, dùng để giới hạn số lượt mỗi ngày.
-- Chỉ hàm cham-luan (khóa service role) đọc và ghi; RLS bật, không có policy nào cho người dùng.
create table if not exists public.apush_luot_cham (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  de_id text not null,
  tong int,
  toi_da int,
  luc timestamptz not null default now()
);
create index if not exists apush_luot_cham_user_luc on public.apush_luot_cham (user_id, luc desc);
alter table public.apush_luot_cham enable row level security;

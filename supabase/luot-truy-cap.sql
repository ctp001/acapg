-- Sổ khách: đếm lượt ghé thư phòng, chỉ quản trị xem được.
-- Mỗi trình duyệt được tính một lượt mỗi ngày (giờ Việt Nam).
-- Ai cũng GHI được một lượt (ghi_luot_truy_cap), nhưng chỉ tài khoản có trong bảng quan_tri
-- mới ĐỌC được số (xem_so_khach). Hai bảng bật RLS và không có policy, nên không ai đọc/sửa
-- thẳng được; mọi việc đi qua các hàm security definer bên dưới. Chạy lại nhiều lần không sao.

create table if not exists public.luot_truy_cap (
  ngay date primary key,
  so_luot integer not null default 0 check (so_luot >= 0)
);
alter table public.luot_truy_cap enable row level security;

create table if not exists public.quan_tri (
  user_id uuid primary key references auth.users (id) on delete cascade,
  ghi_chu text
);
alter table public.quan_tri enable row level security;

create or replace function public.la_quan_tri()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.quan_tri where user_id = auth.uid());
$$;

create or replace function public.ghi_luot_truy_cap()
returns void language sql volatile security definer set search_path = public as $$
  insert into public.luot_truy_cap (ngay, so_luot)
  values ((now() at time zone 'Asia/Ho_Chi_Minh')::date, 1)
  on conflict (ngay) do update set so_luot = public.luot_truy_cap.so_luot + 1;
$$;

-- tổng, hôm nay, và từng ngày trong `so_ngay` ngày gần nhất (ngày không có ai ghé = 0)
create or replace function public.xem_so_khach(so_ngay integer default 30)
returns json language plpgsql stable security definer set search_path = public as $$
declare hom_nay date := (now() at time zone 'Asia/Ho_Chi_Minh')::date;
begin
  if not public.la_quan_tri() then
    raise exception 'Chỉ quản trị mới xem được sổ khách' using errcode = '42501';
  end if;
  return json_build_object(
    'tong', coalesce((select sum(so_luot) from public.luot_truy_cap), 0),
    'hom_nay', coalesce((select so_luot from public.luot_truy_cap where ngay = hom_nay), 0),
    'cac_ngay', (
      select json_agg(json_build_object('ngay', d::date, 'so_luot', coalesce(l.so_luot, 0)) order by d)
      from generate_series(hom_nay - (greatest(least(so_ngay, 366), 1) - 1), hom_nay, interval '1 day') d
      left join public.luot_truy_cap l on l.ngay = d::date
    )
  );
end;
$$;

revoke all on function public.la_quan_tri() from public;
revoke all on function public.ghi_luot_truy_cap() from public;
revoke all on function public.xem_so_khach(integer) from public;
-- Supabase mặc định cấp quyền gọi hàm mới cho anon: thu lại với hai hàm chỉ dành cho người đã đăng nhập
revoke execute on function public.la_quan_tri() from anon;
revoke execute on function public.xem_so_khach(integer) from anon;
grant execute on function public.ghi_luot_truy_cap() to anon, authenticated;
grant execute on function public.la_quan_tri() to authenticated;
grant execute on function public.xem_so_khach(integer) to authenticated;

-- Thêm quản trị (thay bằng email tài khoản ACAPG của quản trị):
-- insert into public.quan_tri (user_id, ghi_chu)
-- select id, 'quản trị chính' from auth.users where email = 'email-cua-quan-tri@example.com'
-- on conflict (user_id) do nothing;

-- Bộ đếm lượt ghé thư phòng.
-- Mỗi trình duyệt được tính một lượt mỗi ngày (giờ Việt Nam). Khách chỉ gọi được hai hàm
-- bên dưới; bảng bật RLS và không có policy nào, nên không ai đọc/sửa trực tiếp được.
-- Chạy được nhiều lần (idempotent).

create table if not exists public.luot_truy_cap (
  ngay date primary key,
  so_luot integer not null default 0 check (so_luot >= 0)
);
alter table public.luot_truy_cap enable row level security;

create or replace function public.xem_luot_truy_cap()
returns json language sql stable security definer set search_path = public as $$
  select json_build_object(
    'tong', coalesce((select sum(so_luot) from public.luot_truy_cap), 0),
    'hom_nay', coalesce((select so_luot from public.luot_truy_cap
                         where ngay = (now() at time zone 'Asia/Ho_Chi_Minh')::date), 0)
  );
$$;

create or replace function public.ghi_luot_truy_cap()
returns json language plpgsql volatile security definer set search_path = public as $$
begin
  insert into public.luot_truy_cap (ngay, so_luot)
  values ((now() at time zone 'Asia/Ho_Chi_Minh')::date, 1)
  on conflict (ngay) do update set so_luot = public.luot_truy_cap.so_luot + 1;
  return public.xem_luot_truy_cap();
end;
$$;

revoke all on function public.xem_luot_truy_cap() from public;
revoke all on function public.ghi_luot_truy_cap() from public;
grant execute on function public.xem_luot_truy_cap() to anon, authenticated;
grant execute on function public.ghi_luot_truy_cap() to anon, authenticated;

"use client";

import { supabase } from "@/lib/data/supabase";
import { useLang } from "@/lib/i18n";
import type { KetQuaCham } from "./types";

export type LoiCham = "demo" | "chua-trien-khai" | "het-luot" | "qua-dai" | "loi";

/** Gửi bài viết tới hàm `cham-luan` trên Supabase; máy chủ giữ khóa API và đề bài. */
export async function guiCham(deId: string, ban: string): Promise<{ ok: true; kq: KetQuaCham } | { ok: false; loi: LoiCham; chiTiet?: string }> {
  if (!supabase) return { ok: false, loi: "demo" };
  try {
    const { data, error } = await supabase.functions.invoke("cham-luan", { body: { deId, ban, ngonNgu: useLang.getState().lang } });
    if (error) {
      const ctx = (error as { context?: Response }).context;
      const status = ctx?.status;
      let chiTiet: string | undefined;
      try { chiTiet = (await ctx?.json())?.error; } catch { /* không có nội dung lỗi */ }
      if (status === 404 || status === 503) return { ok: false, loi: "chua-trien-khai" };
      if (status === 429) return { ok: false, loi: "het-luot", chiTiet };
      if (status === 413) return { ok: false, loi: "qua-dai", chiTiet };
      return { ok: false, loi: "loi", chiTiet: chiTiet ?? error.message };
    }
    return { ok: true, kq: { ...(data as KetQuaCham), cach: "ai" } };
  } catch (e) {
    return { ok: false, loi: "loi", chiTiet: e instanceof Error ? e.message : String(e) };
  }
}

export const demTu = (s: string) => (s.trim() ? s.trim().split(/\s+/).length : 0);

"use client";

import { Loader2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { t } from "@/lib/i18n";

/**
 * Desmos graphing calculator (the calculator used on the digital SAT).
 * Set NEXT_PUBLIC_DESMOS_API_KEY to your own key from https://www.desmos.com/my-api.
 * Without it the Desmos documentation demo key is used, which is meant for testing only.
 */
const DEMO_KEY = "dcb31709b452b1cf9dc26972add0fda6";
const API_KEY = process.env.NEXT_PUBLIC_DESMOS_API_KEY || DEMO_KEY;
const SRC = `https://www.desmos.com/api/v1.12/calculator.js?apiKey=${API_KEY}`;

interface DesmosCalc {
  resize: () => void;
  destroy: () => void;
}
declare global {
  interface Window {
    Desmos?: { GraphingCalculator: (el: HTMLElement, opts?: Record<string, unknown>) => DesmosCalc };
  }
}

let loader: Promise<void> | null = null;
function loadDesmos(): Promise<void> {
  if (window.Desmos) return Promise.resolve();
  if (!loader) {
    loader = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = SRC;
      s.async = true;
      s.onload = () => resolve();
      s.onerror = () => {
        loader = null;
        reject(new Error("load failed"));
      };
      document.head.appendChild(s);
    });
  }
  return loader;
}

/** Stays mounted for the whole module so the student's graphs survive question changes. */
export function DesmosCalculator({ visible }: { visible: boolean }) {
  const el = useRef<HTMLDivElement>(null);
  const calc = useRef<DesmosCalc | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    let alive = true;
    loadDesmos()
      .then(() => {
        if (!alive || !el.current || !window.Desmos || calc.current) return;
        calc.current = window.Desmos.GraphingCalculator(el.current, { keypad: true, expressions: true, settingsMenu: true, zoomButtons: true, border: false });
        setState("ready");
      })
      .catch(() => alive && setState("error"));
    return () => {
      alive = false;
      calc.current?.destroy();
      calc.current = null;
    };
  }, []);

  useEffect(() => {
    if (visible) setTimeout(() => calc.current?.resize(), 0);
  }, [visible]);

  useEffect(() => {
    const onResize = () => calc.current?.resize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <div className="relative h-full w-full">
      <div ref={el} className="h-full w-full" />
      {state === "loading" && (
        <div className="absolute inset-0 flex items-center justify-center gap-2 text-[14px] text-[#555]">
          <Loader2 size={16} className="animate-spin" /> {t("Loading calculator…")}
        </div>
      )}
      {state === "error" && (
        <div className="absolute inset-0 flex items-center justify-center p-6 text-center text-[14px] text-[#555]">
          {t("The calculator could not be loaded. Check your internet connection.")}
        </div>
      )}
    </div>
  );
}

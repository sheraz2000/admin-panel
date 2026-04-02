import { useEffect, useRef, useState } from "react";
import { Check, Palette } from "lucide-react";

import { useMediaQuery } from "../hooks/useMediaQuery";
import { useAdminTheme, type AdminThemeId } from "../theme/adminTheme";
import { cn } from "../lib/cn";
import Modal from "./ui/Modal";

export default function ThemeColorPicker() {
  const { currentTheme, currentThemeId, setTheme, themes } = useAdminTheme();
  const useDesktopPopover = useMediaQuery("(min-width: 640px)");
  const [open, setOpen] = useState(false);
  const pickerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open || !useDesktopPopover) {
      return;
    }

    function handlePointerDown(event: MouseEvent) {
      if (!pickerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    window.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, useDesktopPopover]);

  function handleThemeSelect(themeId: AdminThemeId) {
    if (themeId === currentThemeId) {
      setOpen(false);
      return;
    }

    setTheme(themeId);
    setOpen(false);
  }

  const themeOptions = (
    <>
      <div className="grid gap-1.5">
        {themes.map((theme) => {
          const active = theme.id === currentThemeId;

          return (
            <button
              key={theme.id}
              type="button"
              onClick={() => handleThemeSelect(theme.id)}
              data-hover="surface"
              className={cn(
                "flex items-center gap-3 rounded-2xl border px-3 py-2.5 text-left transition",
                active
                  ? "border-slate-900 bg-slate-50"
                  : "border-slate-200 bg-white hover:bg-slate-50",
              )}
            >
              <div className="flex shrink-0 items-center gap-1.5">
                {theme.preview.map((color, index) => (
                  <span
                    key={`${theme.id}-${index}`}
                    className="h-3.5 w-3.5 rounded-full shadow-sm ring-1 ring-black/5"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-slate-900">
                  {theme.label}
                </p>
                <p className="mt-0.5 text-xs leading-5 text-slate-500">
                  {theme.description}
                </p>
              </div>

              {active ? (
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-900 text-white">
                  <Check className="h-4 w-4" />
                </div>
              ) : null}
            </button>
          );
        })}
      </div>

      <div
        data-hover="surface"
        className="mt-2.5 rounded-2xl bg-slate-50 px-4 py-2.5"
      >
        <p className="text-xs text-slate-500">Current selection</p>
        <p className="mt-1 text-sm font-semibold text-slate-900">
          {currentTheme.label}
        </p>
      </div>
    </>
  );

  return (
    <div ref={pickerRef} className="relative">
      <button
        type="button"
        aria-label="Change color theme"
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => setOpen((previous) => !previous)}
        data-hover="button"
        data-hover-tone="outline"
        className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:text-slate-900 sm:w-auto sm:gap-2 sm:px-4"
      >
        <Palette className="h-5 w-5 shrink-0" />
        <span className="hidden text-sm font-medium sm:inline">Theme</span>
      </button>

      {open && useDesktopPopover ? (
        <div className="absolute right-0 top-full z-50 mt-3 w-[280px] rounded-[28px] border border-slate-200 bg-white p-2.5 shadow-xl shadow-slate-950/10">
          <div className="px-1.5">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
              Color Theme
            </p>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              Pick one color set and apply it across the admin panel.
            </p>
          </div>

          <div className="scrollbar-hidden mt-2.5 max-h-[calc(100vh-12rem)] overflow-y-auto">
            {themeOptions}
          </div>
        </div>
      ) : null}

      {!useDesktopPopover ? (
        <Modal
          open={open}
          onClose={() => setOpen(false)}
          title="Color Theme"
          description="Pick one color set and apply it across the admin panel."
          className="max-w-sm"
        >
          {themeOptions}
        </Modal>
      ) : null}
    </div>
  );
}

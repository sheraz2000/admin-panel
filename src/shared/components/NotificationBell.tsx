import { useEffect, useMemo, useRef, useState } from "react";
import {
  Bell,
  BellRing,
  ChevronRight,
  CircleAlert,
  Mail,
  Smartphone,
  VolumeX,
  type LucideIcon,
} from "lucide-react";

import type {
  NotificationActivityRow,
  NotificationActivityStatus,
  NotificationCategory,
  NotificationChannel,
} from "../../features/notifications/types";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { cn } from "../lib/cn";
import Modal from "./ui/Modal";
import StatusBadge from "./ui/StatusBadge";

type NotificationBellProps = {
  items: NotificationActivityRow[];
  onViewAll: () => void;
};

function formatDate(value: string) {
  return new Date(value).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function channelLabel(channel: NotificationChannel) {
  if (channel === "push") return "Push";
  if (channel === "in_app") return "In-App";
  return "Email";
}

function categoryLabel(category: NotificationCategory) {
  const map: Record<NotificationCategory, string> = {
    social: "Social",
    campaign: "Campaign",
    commerce: "Commerce",
    chat: "Chat",
    live: "Live",
    loyalty: "Loyalty",
  };

  return map[category];
}

function statusTone(status: NotificationActivityStatus) {
  if (status === "delivered") return "success";
  if (status === "queued") return "info";
  if (status === "failed") return "danger";
  return "neutral";
}

function statusLabel(status: NotificationActivityStatus) {
  if (status === "delivered") return "Delivered";
  if (status === "queued") return "Queued";
  if (status === "failed") return "Failed";
  return "Muted";
}

function notificationIcon(
  status: NotificationActivityStatus,
  channel: NotificationChannel,
): LucideIcon {
  if (status === "failed") return CircleAlert;
  if (status === "muted") return VolumeX;
  if (channel === "email") return Mail;
  if (channel === "push") return Smartphone;
  return BellRing;
}

function iconTone(status: NotificationActivityStatus) {
  if (status === "delivered") return "bg-emerald-100 text-emerald-700";
  if (status === "queued") return "bg-sky-100 text-sky-700";
  if (status === "failed") return "bg-red-100 text-red-700";
  return "bg-zinc-100 text-zinc-700";
}

export default function NotificationBell({
  items,
  onViewAll,
}: NotificationBellProps) {
  const useDesktopPopover = useMediaQuery("(min-width: 640px)");
  const [open, setOpen] = useState(false);
  const bellRef = useRef<HTMLDivElement | null>(null);

  const recentItems = useMemo(
    () =>
      [...items]
        .sort(
          (first, second) =>
            new Date(second.createdAt).getTime() -
            new Date(first.createdAt).getTime(),
        )
        .slice(0, 4),
    [items],
  );

  const attentionCount = useMemo(
    () => items.filter((item) => item.status !== "delivered").length,
    [items],
  );

  useEffect(() => {
    if (!open || !useDesktopPopover) {
      return;
    }

    function handlePointerDown(event: MouseEvent) {
      if (!bellRef.current?.contains(event.target as Node)) {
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

  function handleViewAll() {
    setOpen(false);
    onViewAll();
  }

  const notificationsList = recentItems.length ? (
    <div className="space-y-3">
      {recentItems.map((item) => {
        const Icon = notificationIcon(item.status, item.channel);

        return (
          <div
            key={item.id}
            className="rounded-3xl border border-slate-200 bg-slate-50/90 p-3.5"
          >
            <div className="flex items-start gap-3">
              <div
                className={cn(
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl",
                  iconTone(item.status),
                )}
              >
                <Icon className="h-4 w-4" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-slate-900">
                    {item.title}
                  </p>
                  <StatusBadge tone={statusTone(item.status)}>
                    {statusLabel(item.status)}
                  </StatusBadge>
                </div>

                <p className="mt-1 text-xs leading-5 text-slate-500">
                  {item.audienceLabel}
                </p>

                <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span>{channelLabel(item.channel)}</span>
                  <span className="h-1 w-1 rounded-full bg-slate-300" />
                  <span>{categoryLabel(item.category)}</span>
                  <span className="h-1 w-1 rounded-full bg-slate-300" />
                  <span>{formatDate(item.createdAt)}</span>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  ) : (
    <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50 px-4 py-8 text-center">
      <p className="text-sm font-semibold text-slate-900">
        No notifications right now
      </p>
      <p className="mt-1 text-sm text-slate-500">
        New delivery updates will show here as soon as they come in.
      </p>
    </div>
  );

  const panelList = (
    <div>
      <div className="max-h-[calc(100vh-16rem)] overflow-y-auto pr-1">
        {notificationsList}
      </div>

      <button
        type="button"
        onClick={handleViewAll}
        data-hover="button"
        data-hover-tone="outline"
        className="mt-4 inline-flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 shadow-sm transition hover:bg-slate-50"
      >
        <span>Open notifications page</span>
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );

  const desktopPanelContent = (
    <div>
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
            Notifications
          </p>
          <p className="mt-1 text-sm leading-6 text-slate-600">
            Current delivery activity and the latest notification events.
          </p>
        </div>

        <div className="rounded-2xl bg-slate-100 px-3 py-2 text-right">
          <p className="text-[11px] uppercase tracking-[0.16em] text-slate-500">
            Live
          </p>
          <p className="mt-1 text-sm font-semibold text-slate-900">
            {recentItems.length} updates
          </p>
        </div>
      </div>

      <div className="mt-3">{panelList}</div>
    </div>
  );

  const mobilePanelContent = (
    <div>
      <div className="rounded-2xl bg-slate-100 px-3 py-2 text-right">
        <p className="text-[11px] uppercase tracking-[0.16em] text-slate-500">
          Live
        </p>
        <p className="mt-1 text-sm font-semibold text-slate-900">
          {recentItems.length} updates
        </p>
      </div>

      <div className="mt-3">{panelList}</div>
    </div>
  );

  return (
    <div ref={bellRef} className="relative">
      <button
        type="button"
        aria-label="Open notifications"
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => setOpen((previous) => !previous)}
        data-hover="button"
        data-hover-tone="outline"
        className="relative inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:text-slate-900"
      >
        <Bell className="h-5 w-5" />
        {attentionCount > 0 ? (
          <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-slate-900 px-1 text-[10px] font-semibold text-white ring-2 ring-slate-50">
            {attentionCount > 9 ? "9+" : attentionCount}
          </span>
        ) : (
          <span className="absolute right-3 top-3 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
        )}
      </button>

      {open && useDesktopPopover ? (
        <div className="absolute right-0 top-full z-50 mt-3 w-[360px] rounded-[28px] border border-slate-200 bg-white p-3 shadow-xl shadow-slate-950/10 sm:w-[380px]">
          {desktopPanelContent}
        </div>
      ) : null}

      {!useDesktopPopover ? (
        <Modal
          open={open}
          onClose={() => setOpen(false)}
          title="Notifications"
          description="Current delivery activity and the latest notification events."
          className="max-w-md"
        >
          {mobilePanelContent}
        </Modal>
      ) : null}
    </div>
  );
}

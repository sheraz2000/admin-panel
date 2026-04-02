import Button from "../../../shared/components/ui/Button";
import { Card } from "../../../shared/components/ui/Card";
import EmptyState from "../../../shared/components/ui/EmptyState";
import StatusBadge from "../../../shared/components/ui/StatusBadge";
import type { SocialActivityRow } from "../types";

type SocialActivityMobileListProps = {
  data: SocialActivityRow[];
};

function formatDate(value: string) {
  return new Date(value).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function activityLabel(type: SocialActivityRow["activityType"]) {
  const map: Record<SocialActivityRow["activityType"], string> = {
    post_created: "Post Created",
    story_posted: "Story Posted",
    group_created: "Group Created",
    chat_started: "Chat Started",
    live_started: "Live Started",
    content_flagged: "Content Flagged",
  };

  return map[type];
}

function statusTone(status: SocialActivityRow["status"]) {
  if (status === "published") return "success";
  if (status === "live") return "info";
  if (status === "review") return "warning";
  return "danger";
}

export default function SocialActivityMobileList({
  data,
}: SocialActivityMobileListProps) {
  if (!data.length) {
    return (
      <EmptyState
        title="No activity found"
        description="There is no recent social activity to show."
      />
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4">
      {data.map((row) => (
        <Card key={row.id} className="rounded-3xl">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-sm font-semibold text-slate-900">
                  {row.actorName}
                </h3>
                <StatusBadge tone={statusTone(row.status)}>{row.status}</StatusBadge>
              </div>

              <p className="mt-1 text-xs uppercase text-slate-500">{row.actorType}</p>
              <p className="mt-2 text-sm text-slate-900">
                {activityLabel(row.activityType)}
              </p>
              <p className="mt-1 text-sm text-slate-500">{row.targetLabel}</p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 rounded-2xl bg-slate-50 p-3">
            <div>
              <p className="text-xs text-slate-500">Engagement</p>
              <p className="mt-1 text-sm font-medium text-slate-900">
                {row.engagementCount.toLocaleString()}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Time</p>
              <p className="mt-1 text-sm font-medium text-slate-900">
                {formatDate(row.createdAt)}
              </p>
            </div>
          </div>

          <div className="mt-4 flex gap-2">
            <Button variant="outline" fullWidth>
              View
            </Button>
            <Button variant="ghost" fullWidth>
              Moderate
            </Button>
          </div>
        </Card>
      ))}
    </div>
  );
}

import { ArrowRight, Sparkles } from "lucide-react";

import Button from "../../../shared/components/ui/Button";
import { Card } from "../../../shared/components/ui/Card";
import type { DashboardInsight } from "../types";

type AdminInsightCardProps = {
  item: DashboardInsight;
};

export default function AdminInsightCard({ item }: AdminInsightCardProps) {
  return (
    <Card className="rounded-3xl border-slate-200 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white shadow-lg shadow-slate-900/10">
      <div className="flex h-full flex-col">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-sky-200">
          <Sparkles className="h-5 w-5" />
        </div>

        <h3 className="mt-6 text-xl font-semibold">{item.title}</h3>
        <p className="mt-3 text-sm leading-6 text-slate-300">{item.description}</p>
        <p className="mt-4 text-xs leading-5 text-slate-400">{item.helperText}</p>

        <div className="mt-6">
          <Button
            variant="secondary"
            rightIcon={<ArrowRight className="h-4 w-4" />}
          >
            {item.actionLabel}
          </Button>
        </div>
      </div>
    </Card>
  );
}

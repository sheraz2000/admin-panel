import { useState } from "react";
import { toast } from "sonner";

import { Card, CardHeader } from "../../../shared/components/ui/Card";
import type { SecurityControl } from "../types";

type SecurityControlsPanelProps = {
  data: SecurityControl[];
};

export default function SecurityControlsPanel({
  data,
}: SecurityControlsPanelProps) {
  const [controls, setControls] = useState(data);

  function handleToggle(control: SecurityControl) {
    const nextEnabled = !control.enabled;

    setControls((currentControls) =>
      currentControls.map((item) =>
        item.key === control.key ? { ...item, enabled: nextEnabled } : item,
      ),
    );

    toast.success(
      `${control.label} ${nextEnabled ? "enabled" : "disabled"}`,
      {
        description:
          "The security control was updated for this admin session.",
      },
    );
  }

  return (
    <Card className="rounded-3xl">
      <CardHeader
        title="Security Controls"
        subtitle="Platform-level access, privacy, and recovery settings."
      />

      <div className="space-y-3">
        {controls.map((item) => (
          <div
            key={item.key}
            className="flex flex-col gap-3 rounded-2xl border border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-slate-900">{item.label}</p>
              <p className="mt-1 text-sm leading-6 text-slate-500">
                {item.description}
              </p>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                aria-pressed={item.enabled}
                onClick={() => handleToggle(item)}
                className={[
                  "relative inline-flex h-7 w-12 items-center rounded-full transition",
                  item.enabled ? "bg-slate-900" : "bg-slate-300",
                ].join(" ")}
              >
                <span
                  className={[
                    "inline-block h-5 w-5 transform rounded-full bg-white transition",
                    item.enabled ? "translate-x-6" : "translate-x-1",
                  ].join(" ")}
                />
              </button>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

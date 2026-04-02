import { useDeferredValue, useState, useTransition } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  BellRing,
  Globe2,
  Save,
  Settings2,
  ShieldCheck,
} from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { Card, CardHeader } from "../../shared/components/ui/Card";
import Button from "../../shared/components/ui/Button";
import Input from "../../shared/components/ui/Input";
import PageHeader from "../../shared/components/ui/PageHeader";
import StatusBadge from "../../shared/components/ui/StatusBadge";
import { cn } from "../../shared/lib/cn";
import {
  settingsDefaults,
  settingsStatusCards,
  timezoneOptions,
} from "../data/settings.mock";

function isValidUrl(value: string) {
  try {
    new URL(value);
    return true;
  } catch {
    return false;
  }
}

const settingsSchema = z.object({
  workspaceName: z.string().trim().min(3, "Use at least 3 characters."),
  supportEmail: z.string().trim().email("Enter a valid email address."),
  defaultTimezone: z.string().min(1, "Select a timezone."),
  sessionTimeoutMinutes: z
    .number()
    .min(5, "Timeout must be at least 5 minutes.")
    .max(240, "Timeout must stay within 240 minutes."),
  maxUploadSizeMb: z
    .number()
    .min(5, "Upload size must be at least 5 MB.")
    .max(500, "Upload size must stay within 500 MB."),
  incidentWebhook: z
    .string()
    .trim()
    .refine((value) => value === "" || isValidUrl(value), {
      message: "Enter a valid URL.",
    }),
  maintenanceMode: z.boolean(),
  requireTwoFactor: z.boolean(),
  notifyOnCriticalIncidents: z.boolean(),
  weeklyDigestEnabled: z.boolean(),
  moderationEscalationNote: z
    .string()
    .trim()
    .max(180, "Keep the escalation note under 180 characters."),
});

type SettingsFormValues = z.infer<typeof settingsSchema>;

type ToggleFieldName =
  | "maintenanceMode"
  | "requireTwoFactor"
  | "notifyOnCriticalIncidents"
  | "weeklyDigestEnabled";

type ToggleDefinition = {
  name: ToggleFieldName;
  title: string;
  description: string;
};

const toggleFields: ToggleDefinition[] = [
  {
    name: "requireTwoFactor",
    title: "Require 2FA for admins",
    description: "Block access to admin workflows until a second factor is verified.",
  },
  {
    name: "notifyOnCriticalIncidents",
    title: "Critical incident alerts",
    description: "Push notification and webhook delivery when high-severity failures occur.",
  },
  {
    name: "weeklyDigestEnabled",
    title: "Weekly operational digest",
    description: "Send a summary of delivery, moderation, and dispute trends every Monday.",
  },
  {
    name: "maintenanceMode",
    title: "Maintenance mode",
    description: "Temporarily restrict high-risk admin actions while changes are being applied.",
  },
];

const fieldClassName =
  "h-11 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm text-slate-900 outline-none transition focus:border-slate-300 focus:ring-2 focus:ring-slate-200";

const textareaClassName =
  "min-h-[108px] w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-300 focus:ring-2 focus:ring-slate-200";

function formatSavedTime(value: Date) {
  return value.toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function SettingsPage() {
  const [savedSettings, setSavedSettings] =
    useState<SettingsFormValues>(settingsDefaults);
  const [lastSavedAt, setLastSavedAt] = useState<Date>(new Date());
  const [isPending, startTransition] = useTransition();

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: settingsDefaults,
    mode: "onBlur",
  });

  const watchedValues = useWatch({ control }) as SettingsFormValues;
  const previewValues = useDeferredValue(watchedValues);
  const currentValues = previewValues ?? settingsDefaults;
  const saving = isSubmitting || isPending;

  const onSubmit = handleSubmit(async (values) => {
    await new Promise<void>((resolve) => {
      window.setTimeout(resolve, 450);
    });

    startTransition(() => {
      setSavedSettings(values);
      setLastSavedAt(new Date());
      reset(values);
    });

    toast.success("Settings saved", {
      description: "Operational preferences were updated successfully.",
    });
  });

  function handleRevertChanges() {
    reset(savedSettings);
    toast("Unsaved changes were reverted.");
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings"
        subtitle="Manage the admin workspace, security defaults, alert routing, and operational guardrails."
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <Button
              disabled={!isDirty || saving}
              onClick={handleRevertChanges}
              variant="outline"
            >
              Revert Changes
            </Button>
            <Button
              form="settings-form"
              leftIcon={<Save className="h-4 w-4" />}
              loading={saving}
              type="submit"
            >
              Save Settings
            </Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {settingsStatusCards.map((item) => (
          <Card key={item.id}>
            <p className="text-sm font-medium text-slate-500">{item.label}</p>
            <p className="mt-2 text-2xl font-semibold text-slate-900">{item.value}</p>
            <p className="mt-2 text-sm leading-6 text-slate-500">{item.helperText}</p>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1.45fr)_minmax(320px,0.85fr)]">
        <form className="space-y-4" id="settings-form" onSubmit={onSubmit}>
          <Card>
            <CardHeader
              title="Workspace Defaults"
              subtitle="Core account and session settings for the admin panel."
              action={<Globe2 className="h-5 w-5 text-slate-400" />}
            />

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Input
                autoComplete="organization"
                error={errors.workspaceName?.message}
                label="Workspace Name"
                placeholder="Enter workspace name"
                {...register("workspaceName")}
              />

              <Input
                autoComplete="email"
                error={errors.supportEmail?.message}
                label="Support Email"
                placeholder="ops@example.com"
                type="email"
                {...register("supportEmail")}
              />

              <div className="w-full">
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Default Timezone
                </label>
                <select
                  className={cn(
                    fieldClassName,
                    errors.defaultTimezone &&
                      "border-red-400 focus:border-red-400 focus:ring-red-100",
                  )}
                  {...register("defaultTimezone")}
                >
                  {timezoneOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors.defaultTimezone ? (
                  <p className="mt-1.5 text-xs text-red-600">
                    {errors.defaultTimezone.message}
                  </p>
                ) : null}
              </div>

              <Input
                error={errors.incidentWebhook?.message}
                hint="Leave blank to disable webhook escalation."
                label="Incident Webhook"
                placeholder="https://hooks.example.com/..."
                type="url"
                {...register("incidentWebhook")}
              />

              <Input
                error={errors.sessionTimeoutMinutes?.message}
                label="Session Timeout (Minutes)"
                max={240}
                min={5}
                type="number"
                {...register("sessionTimeoutMinutes", {
                  valueAsNumber: true,
                })}
              />

              <Input
                error={errors.maxUploadSizeMb?.message}
                label="Max Upload Size (MB)"
                max={500}
                min={5}
                type="number"
                {...register("maxUploadSizeMb", {
                  valueAsNumber: true,
                })}
              />
            </div>
          </Card>

          <Card>
            <CardHeader
              title="Security and Notification Policies"
              subtitle="Use validated toggles to keep alerting and admin access predictable."
              action={<ShieldCheck className="h-5 w-5 text-slate-400" />}
            />

            <div className="space-y-3">
              {toggleFields.map((item) => (
                <label
                  key={item.name}
                  className="flex cursor-pointer items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
                >
                  <input
                    className="mt-1 h-4 w-4 rounded border-slate-300 text-slate-900 focus:ring-slate-300"
                    type="checkbox"
                    {...register(item.name)}
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                    <p className="mt-1 text-sm leading-6 text-slate-500">
                      {item.description}
                    </p>
                  </div>
                </label>
              ))}
            </div>
          </Card>

          <Card>
            <CardHeader
              title="Moderation Escalation Note"
              subtitle="A short policy reminder shown to operators handling moderation backlogs."
              action={<BellRing className="h-5 w-5 text-slate-400" />}
            />

            <label className="block text-sm font-medium text-slate-700">
              Escalation Guidance
            </label>
            <textarea
              className={cn(
                "mt-2",
                textareaClassName,
                errors.moderationEscalationNote &&
                  "border-red-400 focus:border-red-400 focus:ring-red-100",
              )}
              maxLength={180}
              placeholder="Describe when moderators should escalate a queue item."
              {...register("moderationEscalationNote")}
            />
            <div className="mt-2 flex items-center justify-between gap-3">
              <p className="text-xs text-slate-500">
                Keep this concise so the note remains visible inside busy queues.
              </p>
              <StatusBadge tone="neutral">
                {currentValues.moderationEscalationNote.length}/180
              </StatusBadge>
            </div>
            {errors.moderationEscalationNote ? (
              <p className="mt-1.5 text-xs text-red-600">
                {errors.moderationEscalationNote.message}
              </p>
            ) : null}
          </Card>
        </form>

        <div className="space-y-4">
          <Card>
            <CardHeader
              title="Live Summary"
              subtitle="A deferred preview of the configuration currently in the form."
              action={<Settings2 className="h-5 w-5 text-slate-400" />}
            />

            <div className="space-y-4">
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Workspace
                </p>
                <p className="mt-2 text-lg font-semibold text-slate-900">
                  {currentValues.workspaceName}
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  {currentValues.supportEmail}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-1">
                <div className="rounded-2xl border border-slate-200 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Session policy
                  </p>
                  <p className="mt-2 text-sm font-semibold text-slate-900">
                    {currentValues.sessionTimeoutMinutes} minute timeout
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    Upload limit {currentValues.maxUploadSizeMb} MB
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Incident routing
                  </p>
                  <p className="mt-2 text-sm font-semibold text-slate-900">
                    {currentValues.incidentWebhook ? "Webhook enabled" : "Webhook disabled"}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    Timezone {currentValues.defaultTimezone}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <StatusBadge
                  tone={currentValues.requireTwoFactor ? "success" : "warning"}
                >
                  {currentValues.requireTwoFactor ? "2FA enforced" : "2FA optional"}
                </StatusBadge>
                <StatusBadge
                  tone={
                    currentValues.notifyOnCriticalIncidents ? "info" : "neutral"
                  }
                >
                  {currentValues.notifyOnCriticalIncidents
                    ? "Critical alerts on"
                    : "Critical alerts off"}
                </StatusBadge>
                <StatusBadge
                  tone={currentValues.maintenanceMode ? "warning" : "success"}
                >
                  {currentValues.maintenanceMode ? "Maintenance active" : "Maintenance off"}
                </StatusBadge>
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader
              title="Last Applied"
              subtitle="Most recently saved workspace configuration."
            />

            <div className="space-y-3 text-sm text-slate-600">
              <div className="flex items-center justify-between gap-3">
                <span className="text-slate-500">Saved at</span>
                <span className="font-semibold text-slate-900">
                  {formatSavedTime(lastSavedAt)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-slate-500">Workspace</span>
                <span className="font-semibold text-slate-900">
                  {savedSettings.workspaceName}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-slate-500">Auth policy</span>
                <span className="font-semibold text-slate-900">
                  {savedSettings.requireTwoFactor ? "2FA required" : "2FA optional"}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-slate-500">Critical alerts</span>
                <span className="font-semibold text-slate-900">
                  {savedSettings.notifyOnCriticalIncidents ? "Enabled" : "Disabled"}
                </span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

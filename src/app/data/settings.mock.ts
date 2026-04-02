export type SettingsFormDefaults = {
  workspaceName: string;
  supportEmail: string;
  defaultTimezone: string;
  sessionTimeoutMinutes: number;
  maxUploadSizeMb: number;
  incidentWebhook: string;
  maintenanceMode: boolean;
  requireTwoFactor: boolean;
  notifyOnCriticalIncidents: boolean;
  weeklyDigestEnabled: boolean;
  moderationEscalationNote: string;
};

export type SettingsStatusCard = {
  id: string;
  label: string;
  value: string;
  helperText: string;
};

export const settingsDefaults: SettingsFormDefaults = {
  workspaceName: "Doc Admin Panel",
  supportEmail: "ops@docpanel.app",
  defaultTimezone: "Asia/Karachi",
  sessionTimeoutMinutes: 30,
  maxUploadSizeMb: 50,
  incidentWebhook: "https://hooks.example.com/admin/critical-incidents",
  maintenanceMode: false,
  requireTwoFactor: true,
  notifyOnCriticalIncidents: true,
  weeklyDigestEnabled: true,
  moderationEscalationNote:
    "Escalate moderation items older than 45 minutes to the trust team lead.",
};

export const timezoneOptions = [
  "UTC",
  "Asia/Karachi",
  "Europe/London",
  "America/New_York",
  "Asia/Dubai",
] as const;

export const settingsStatusCards: SettingsStatusCard[] = [
  {
    id: "status-1",
    label: "Auth Policy",
    value: "2FA Required",
    helperText:
      "Admin access requires a second factor before checkout or moderation actions.",
  },
  {
    id: "status-2",
    label: "Incident Flow",
    value: "Webhook Live",
    helperText:
      "Critical incident alerts route to the admin escalation endpoint.",
  },
  {
    id: "status-3",
    label: "Session Guard",
    value: "30 Minutes",
    helperText:
      "Idle sessions expire before elevated actions become risky.",
  },
];

export type AuthProviderKey = "email" | "google" | "apple" | "phone";

export type ProviderStatus = "enabled" | "disabled" | "maintenance";

export type SecurityToggleKey =
  | "requireReauthentication"
  | "enable2FA"
  | "allowPasswordReset"
  | "allowPhoneChange"
  | "allowEmailChange"
  | "gdprCompliance"
  | "privacyControls"
  | "pushNotifications"
  | "emailNotifications";

export type AuthMethod = {
  id: string;
  provider: AuthProviderKey;
  title: string;
  description: string;
  status: ProviderStatus;
  adoptionRate: number;
  totalUsers: number;
};

export type SecurityMetric = {
  id: string;
  title: string;
  value: string | number;
  helperText?: string;
};

export type SecurityControl = {
  key: SecurityToggleKey;
  label: string;
  description: string;
  enabled: boolean;
};

export type AuthActivityStatus = "success" | "warning" | "failed";

export type AuthActivityRow = {
  id: string;
  userName: string;
  email: string;
  event: string;
  provider: AuthProviderKey;
  ipAddress: string;
  location: string;
  timestamp: string;
  status: AuthActivityStatus;
};

export type AuthSecuritySummary = {
  totalLoginAttempts: number;
  successfulLogins: number;
  failedLogins: number;
  passwordResetRequests: number;
  verifiedAccounts: number;
  pendingVerifications: number;
};
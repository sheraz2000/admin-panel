import Button from "../../../shared/components/ui/Button";
import PageHeader from "../../../shared/components/ui/PageHeader";
import { useMediaQuery } from "../../../shared/hooks/useMediaQuery";
import { downloadJsonFile } from "../../../shared/lib/demoActions";
import {
  profileSettingsOverviewMetrics,
  profileSettingsRows,
  profileStatusCards,
  supportRequests,
} from "../data/profileSettings.mock";
import ProfileSettingsMobileList from "../components/ProfileSettingsMobileList";
import ProfileSettingsOverviewCard from "../components/ProfileSettingsOverviewCard";
import ProfileSettingsTable from "../components/ProfileSettingsTable";
import ProfileStatusCard from "../components/ProfileStatusCard";
import SupportRequestsCard from "../components/SupportRequestsCard";

export default function ProfileSettingsPage() {
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  function handleExportReport() {
    downloadJsonFile(
      "profile-settings-report.json",
      {
        exportedAt: new Date().toISOString(),
        metrics: profileSettingsOverviewMetrics,
        statusCards: profileStatusCards,
        supportRequests,
        profileActivity: profileSettingsRows,
      },
      {
        successTitle: "Profile report exported",
        successDescription:
          "Profile settings, support requests, and account health data were downloaded.",
      },
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Profile & Settings"
        subtitle="Manage profile completeness, privacy controls, payment setup, contributions history, and support activity across user accounts."
        actions={<Button onClick={handleExportReport}>Export Profile Report</Button>}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {profileSettingsOverviewMetrics.map((item) => (
          <ProfileSettingsOverviewCard
            key={item.id}
            title={item.title}
            value={item.value}
            helperText={item.helperText}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        {profileStatusCards.map((item) => (
          <ProfileStatusCard key={item.id} item={item} />
        ))}
      </div>

      <SupportRequestsCard items={supportRequests} />

      <div className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Profile Settings Activity
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Review profile health, privacy visibility, saved payment methods,
            support load, and settings-related user activity.
          </p>
        </div>

        {isDesktop ? (
          <ProfileSettingsTable data={profileSettingsRows} />
        ) : (
          <ProfileSettingsMobileList data={profileSettingsRows} />
        )}
      </div>
    </div>
  );
}

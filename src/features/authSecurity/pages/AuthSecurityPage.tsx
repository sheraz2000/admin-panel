import Button from "../../../shared/components/ui/Button";
import PageHeader from "../../../shared/components/ui/PageHeader";
import { useMediaQuery } from "../../../shared/hooks/useMediaQuery";
import { downloadJsonFile } from "../../../shared/lib/demoActions";
import {
  authActivityRows,
  authMethods,
  authSecurityMetrics,
  securityControls,
} from "../data/authSecurity.mock";
import AuthActivityMobileList from "../components/AuthActivityMobileList";
import AuthActivityTable from "../components/AuthActivityTable";
import AuthMethodCard from "../components/AuthMethodCard";
import SecurityControlsPanel from "../components/SecurityControlsPanel";
import SecurityOverviewCard from "../components/SecurityOverviewCard";

export default function AuthSecurityPage() {
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  function handleExportReport() {
    downloadJsonFile(
      "auth-security-report.json",
      {
        exportedAt: new Date().toISOString(),
        metrics: authSecurityMetrics,
        methods: authMethods,
        securityControls,
        recentActivity: authActivityRows,
      },
      {
        successTitle: "Security report exported",
        successDescription:
          "Authentication methods, security controls, and activity logs were downloaded.",
      },
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Authentication & Security"
        subtitle="Monitor login methods, verification flows, account recovery settings, privacy controls, and recent security activity across the platform."
        actions={<Button onClick={handleExportReport}>Export Security Report</Button>}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {authSecurityMetrics.map((item) => (
          <SecurityOverviewCard
            key={item.id}
            title={item.title}
            value={item.value}
            helperText={item.helperText}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        {authMethods.map((item) => (
          <AuthMethodCard key={item.id} item={item} />
        ))}
      </div>

      <SecurityControlsPanel data={securityControls} />

      <div className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Recent Authentication Activity
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Review recent login, verification, and account recovery events.
          </p>
        </div>

        {isDesktop ? (
          <AuthActivityTable data={authActivityRows} />
        ) : (
          <AuthActivityMobileList data={authActivityRows} />
        )}
      </div>
    </div>
  );
}

import Button from "../../../shared/components/ui/Button";
import PageHeader from "../../../shared/components/ui/PageHeader";
import { useMediaQuery } from "../../../shared/hooks/useMediaQuery";
import { downloadJsonFile } from "../../../shared/lib/demoActions";
import {
  campaignActivityRows,
  campaignApprovalQueue,
  campaignStatusCards,
  crowdfundingOverviewMetrics,
} from "../data/crowdfunding.mock";
import CampaignActivityMobileList from "../components/CampaignActivityMobileList";
import CampaignActivityTable from "../components/CampaignActivityTable";
import CampaignApprovalQueue from "../components/CampaignApprovalQueue";
import CampaignStatusCard from "../components/CampaignStatusCard";
import CrowdfundingOverviewCard from "../components/CrowdfundingOverviewCard";

export default function CrowdfundingPage() {
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  function handleExportReport() {
    downloadJsonFile(
      "crowdfunding-report.json",
      {
        exportedAt: new Date().toISOString(),
        metrics: crowdfundingOverviewMetrics,
        statusCards: campaignStatusCards,
        approvalQueue: campaignApprovalQueue,
        recentActivity: campaignActivityRows,
      },
      {
        successTitle: "Campaign report exported",
        successDescription:
          "Crowdfunding health, approvals, and activity data were downloaded.",
      },
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Crowdfunding"
        subtitle="Manage campaign approvals, funding activity, backing signals, reviews, and overall campaign performance from one admin workspace."
        actions={<Button onClick={handleExportReport}>Export Campaign Report</Button>}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {crowdfundingOverviewMetrics.map((item) => (
          <CrowdfundingOverviewCard
            key={item.id}
            title={item.title}
            value={item.value}
            helperText={item.helperText}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        {campaignStatusCards.map((item) => (
          <CampaignStatusCard key={item.id} item={item} />
        ))}
      </div>

      <CampaignApprovalQueue items={campaignApprovalQueue} />

      <div className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Recent Campaign Activity
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Review campaign performance, funding progress, backer activity, and
            current moderation state.
          </p>
        </div>

        {isDesktop ? (
          <CampaignActivityTable data={campaignActivityRows} />
        ) : (
          <CampaignActivityMobileList data={campaignActivityRows} />
        )}
      </div>
    </div>
  );
}

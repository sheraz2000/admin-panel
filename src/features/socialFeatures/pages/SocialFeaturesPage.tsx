import Button from "../../../shared/components/ui/Button";
import PageHeader from "../../../shared/components/ui/PageHeader";
import { useMediaQuery } from "../../../shared/hooks/useMediaQuery";
import { downloadJsonFile } from "../../../shared/lib/demoActions";
import {
  moderationQueue,
  socialActivityRows,
  socialFeatureCards,
  socialOverviewMetrics,
} from "../data/socialFeatures.mock";
import ModerationQueueCard from "../components/ModerationQueueCard";
import SocialActivityMobileList from "../components/SocialActivityMobileList";
import SocialActivityTable from "../components/SocialActivityTable";
import SocialFeatureCard from "../components/SocialFeatureCard";
import SocialOverviewCard from "../components/SocialOverviewCard";

export default function SocialFeaturesPage() {
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  function handleExportReport() {
    downloadJsonFile(
      "social-features-report.json",
      {
        exportedAt: new Date().toISOString(),
        metrics: socialOverviewMetrics,
        featureCards: socialFeatureCards,
        moderationQueue,
        recentActivity: socialActivityRows,
      },
      {
        successTitle: "Social report exported",
        successDescription:
          "Social feature health, moderation backlog, and activity data were downloaded.",
      },
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Social Features"
        subtitle="Monitor posts, stories, chat spaces, live activity, moderation flow, and overall community engagement from one admin workspace."
        actions={<Button onClick={handleExportReport}>Export Social Report</Button>}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {socialOverviewMetrics.map((item) => (
          <SocialOverviewCard
            key={item.id}
            title={item.title}
            value={item.value}
            helperText={item.helperText}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        {socialFeatureCards.map((item) => (
          <SocialFeatureCard key={item.id} item={item} />
        ))}
      </div>

      <ModerationQueueCard items={moderationQueue} />

      <div className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Recent Social Activity
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Review recent posts, stories, chats, groups, flagged content, and live
            sessions.
          </p>
        </div>

        {isDesktop ? (
          <SocialActivityTable data={socialActivityRows} />
        ) : (
          <SocialActivityMobileList data={socialActivityRows} />
        )}
      </div>
    </div>
  );
}

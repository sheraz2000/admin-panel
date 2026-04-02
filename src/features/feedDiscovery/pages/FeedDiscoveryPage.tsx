import Button from "../../../shared/components/ui/Button";
import PageHeader from "../../../shared/components/ui/PageHeader";
import { useMediaQuery } from "../../../shared/hooks/useMediaQuery";
import { downloadJsonFile } from "../../../shared/lib/demoActions";
import DiscoveryStatusCard from "../components/DiscoveryStatusCard";
import FeedActivityMobileList from "../components/FeedActivityMobileList";
import FeedActivityTable from "../components/FeedActivityTable";
import FeedDiscoveryOverviewCard from "../components/FeedDiscoveryOverviewCard";
import TrendingContentCard from "../components/TrendingContentCard";
import {
  discoveryStatusCards,
  feedActivityRows,
  feedDiscoveryOverviewMetrics,
  flaggedDiscoveryItems,
  highlightedDiscoveryItems,
  trendingContentItems,
} from "../data/feedDiscovery.mock";

export default function FeedDiscoveryPage() {
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  function handleExportReport() {
    downloadJsonFile(
      "feed-discovery-report.json",
      {
        exportedAt: new Date().toISOString(),
        metrics: feedDiscoveryOverviewMetrics,
        statusCards: discoveryStatusCards,
        trendingContentItems,
        highlightedDiscoveryItems,
        flaggedDiscoveryItems,
        recentActivity: feedActivityRows,
      },
      {
        successTitle: "Discovery report exported",
        successDescription:
          "Feed, discovery, and ranking activity data were downloaded.",
      },
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Feed & Discovery"
        subtitle="Monitor feed ranking, explore reach, search visibility, and discovery safety signals from one admin workspace."
        actions={<Button onClick={handleExportReport}>Export Discovery Report</Button>}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {feedDiscoveryOverviewMetrics.map((item) => (
          <FeedDiscoveryOverviewCard
            key={item.id}
            title={item.title}
            value={item.value}
            helperText={item.helperText}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        {discoveryStatusCards.map((item) => (
          <DiscoveryStatusCard key={item.id} item={item} />
        ))}
      </div>

      <TrendingContentCard
        trendingItems={trendingContentItems}
        highlightedItems={highlightedDiscoveryItems}
        flaggedItems={flaggedDiscoveryItems}
      />

      <div className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Recent Feed Activity
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Review ranking changes, highlighted placements, search spikes, and
            flagged discovery events across the platform.
          </p>
        </div>

        {isDesktop ? (
          <FeedActivityTable data={feedActivityRows} />
        ) : (
          <FeedActivityMobileList data={feedActivityRows} />
        )}
      </div>
    </div>
  );
}

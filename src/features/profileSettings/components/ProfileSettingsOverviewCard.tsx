import { Card } from "../../../shared/components/ui/Card";

type ProfileSettingsOverviewCardProps = {
  title: string;
  value: string | number;
  helperText?: string;
};

export default function ProfileSettingsOverviewCard({
  title,
  value,
  helperText,
}: ProfileSettingsOverviewCardProps) {
  return (
    <Card className="rounded-3xl">
      <p className="text-sm font-medium text-slate-500">{title}</p>
      <h3 className="mt-2 text-2xl font-semibold text-slate-900">{value}</h3>
      {helperText ? (
        <p className="mt-2 text-xs text-slate-500">{helperText}</p>
      ) : null}
    </Card>
  );
}

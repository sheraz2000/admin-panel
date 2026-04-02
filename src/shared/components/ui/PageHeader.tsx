import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

type PageHeaderProps = {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  children?: ReactNode;
  className?: string;
  showHeading?: boolean;
};

export default function PageHeader({
  title,
  subtitle,
  actions,
  children,
  className,
  showHeading = false,
}: PageHeaderProps) {
  const shouldRenderHeading = showHeading || Boolean(children);

  if (!shouldRenderHeading && !actions) {
    return null;
  }

  return (
    <div
      className={cn(
        shouldRenderHeading
          ? "mb-6 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between"
          : "mb-6 flex justify-start sm:justify-end",
        className,
      )}
    >
      {shouldRenderHeading ? (
        <div className="min-w-0">
          {showHeading ? (
            <>
              <h1 className="text-2xl font-semibold text-slate-900">{title}</h1>
              {subtitle ? (
                <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-600">
                  {subtitle}
                </p>
              ) : null}
            </>
          ) : null}

          {children ? <div className={showHeading ? "mt-4" : undefined}>{children}</div> : null}
        </div>
      ) : null}

      {actions ? <div className="shrink-0">{actions}</div> : null}
    </div>
  );
}

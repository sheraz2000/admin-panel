import {
  Children,
  isValidElement,
  type ButtonHTMLAttributes,
  type MouseEventHandler,
  type ReactNode,
} from "react";
import { toast } from "sonner";
import { cn } from "../../lib/cn";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "danger";
type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
  loading?: boolean;
  fallbackDescription?: string;
  fallbackLabel?: string;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-slate-900 text-white hover:bg-slate-800 border border-slate-900",
  secondary:
    "bg-cyan-600 text-white hover:bg-cyan-700 border border-cyan-600",
  outline:
    "bg-white text-slate-900 border border-slate-200 hover:bg-slate-50",
  ghost:
    "bg-transparent text-slate-700 border border-transparent hover:bg-slate-100",
  danger:
    "bg-red-600 text-white hover:bg-red-700 border border-red-600",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-3 text-sm rounded-xl",
  md: "h-11 px-4 text-sm rounded-2xl",
  lg: "h-12 px-5 text-base rounded-2xl",
};

export default function Button({
  className,
  children,
  variant = "primary",
  size = "md",
  leftIcon,
  rightIcon,
  fullWidth = false,
  loading = false,
  disabled,
  type = "button",
  fallbackDescription,
  fallbackLabel,
  onClick,
  ...props
}: ButtonProps) {
  const handleClick: MouseEventHandler<HTMLButtonElement> = (event) => {
    onClick?.(event);

    if (event.defaultPrevented || onClick || type !== "button" || disabled || loading) {
      return;
    }

    const actionLabel =
      fallbackLabel || getTextContent(children) || "Action";

    toast(actionLabel, {
      description:
        fallbackDescription ??
        "This control is wired for the demo and ready for backend integration.",
    });
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={handleClick}
      data-hover="button"
      data-hover-tone={variant}
      className={cn(
        "inline-flex items-center justify-center gap-2 font-medium shadow-sm transition focus:outline-none focus:ring-2 focus:ring-slate-300 disabled:cursor-not-allowed disabled:opacity-60",
        variantClasses[variant],
        sizeClasses[size],
        fullWidth && "w-full",
        className,
      )}
      {...props}
    >
      {loading ? (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      ) : (
        leftIcon
      )}
      <span className="truncate">{children}</span>
      {!loading && rightIcon}
    </button>
  );
}

function getTextContent(node: ReactNode): string {
  return Children.toArray(node)
    .map((child) => {
      if (typeof child === "string" || typeof child === "number") {
        return String(child);
      }

      if (isValidElement<{ children?: ReactNode }>(child)) {
        return getTextContent(child.props.children);
      }

      return "";
    })
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}

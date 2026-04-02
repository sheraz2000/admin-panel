import { Search, X } from "lucide-react";
import { cn } from "../../lib/cn";

type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  inputClassName?: string;
};

export default function SearchBar({
  value,
  onChange,
  placeholder = "Search...",
  className,
  inputClassName,
}: SearchBarProps) {
  return (
    <div
      data-hover="field"
      className={cn(
        "flex h-11 w-full items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 shadow-sm transition focus-within:border-slate-300",
        className,
      )}
    >
      <Search className="h-4 w-4 shrink-0 text-slate-400" />

      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={cn(
          "w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400",
          inputClassName,
        )}
      />

      {value ? (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => onChange("")}
          data-hover="button"
          data-hover-tone="ghost"
          className="inline-flex h-7 w-7 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
        >
          <X className="h-4 w-4" />
        </button>
      ) : null}
    </div>
  );
}

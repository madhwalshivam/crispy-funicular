import { User } from "lucide-react";

export default function Avatar({
  className = "",
  iconClassName = "",
  ring = true,
}: {
  className?: string;
  iconClassName?: string;
  ring?: boolean;
}) {
  return (
    <span
      className={`flex items-center justify-center rounded-full bg-gradient-to-br from-brand/25 to-surface-2 text-brand ${
        ring ? "ring-2 ring-brand/30" : ""
      } ${className}`}
    >
      <User className={iconClassName || "h-1/2 w-1/2"} strokeWidth={1.6} aria-hidden="true" />
    </span>
  );
}

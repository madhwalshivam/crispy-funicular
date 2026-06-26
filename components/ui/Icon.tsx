import {
  Dumbbell,
  Activity,
  Move,
  Apple,
  Users,
  Sprout,
  TrendingUp,
  Trophy,
  Laptop,
  UserCheck,
  BadgeCheck,
  Map,
  LineChart,
  Salad,
  Clock,
  type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  Dumbbell,
  Activity,
  Move,
  Apple,
  Users,
  Sprout,
  TrendingUp,
  Trophy,
  Laptop,
  UserCheck,
  BadgeCheck,
  Map,
  LineChart,
  Salad,
  Clock,
};

export default function Icon({
  name,
  className,
  strokeWidth = 1.5,
}: {
  name: string;
  className?: string;
  strokeWidth?: number;
}) {
  const Cmp = map[name] ?? Activity;
  return <Cmp className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}

import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  label: string;
  value: number | string;
  icon: LucideIcon;
  color?: string;
}

const StatsCard = ({ label, value, icon: Icon, color = "text-primary" }: StatsCardProps) => (
  <div className="rounded-lg border bg-card p-5">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="mt-1 text-2xl font-display font-bold">{value}</p>
      </div>
      <div className={`rounded-lg bg-muted p-3 ${color}`}>
        <Icon className="h-5 w-5" />
      </div>
    </div>
  </div>
);

export default StatsCard;

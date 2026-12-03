import { Briefcase, Building2, HeartPulse, House, KeyRound, Landmark, Milestone, PiggyBank, RefreshCcw, ShieldCheck, Store, TrendingUp, Truck, Wallet, type LucideProps } from "lucide-react";

const map = { Briefcase, Building2, HeartPulse, House, KeyRound, Landmark, Milestone, PiggyBank, RefreshCcw, ShieldCheck, Store, TrendingUp, Truck, Wallet };

export function ServiceIcon({ name, ...props }: { name: string } & LucideProps) {
  const Icon = map[name as keyof typeof map] ?? House;
  return <Icon {...props} />;
}

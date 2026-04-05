declare module 'lucide-react' {
  import type { ForwardRefExoticComponent, RefAttributes, SVGProps } from 'react'
  export type LucideIcon = ForwardRefExoticComponent<
    Omit<SVGProps<SVGSVGElement>, 'ref'> & RefAttributes<SVGSVGElement>
  >
  export const ArrowDownLeft: LucideIcon
  export const ArrowUpRight: LucideIcon
  export const BarChart3: LucideIcon
  export const BookOpen: LucideIcon
  export const Building2: LucideIcon
  export const ChevronLeft: LucideIcon
  export const ChevronRight: LucideIcon
  export const Download: LucideIcon
  export const HelpCircle: LucideIcon
  export const Landmark: LucideIcon
  export const LayoutDashboard: LucideIcon
  export const Lightbulb: LucideIcon
  export const Moon: LucideIcon
  export const MousePointerClick: LucideIcon
  export const Pencil: LucideIcon
  export const PieChart: LucideIcon
  export const Plus: LucideIcon
  export const RefreshCw: LucideIcon
  export const Search: LucideIcon
  export const ShieldCheck: LucideIcon
  export const Sparkles: LucideIcon
  export const Sun: LucideIcon
  export const TrendingDown: LucideIcon
  export const TrendingUp: LucideIcon
  export const Users: LucideIcon
  export const Wallet: LucideIcon
  export const X: LucideIcon
  export const Zap: LucideIcon
}

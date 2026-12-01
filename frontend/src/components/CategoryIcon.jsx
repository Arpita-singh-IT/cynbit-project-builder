import {
  Globe,
  LayoutDashboard,
  Smartphone,
  Bot,
  Layers,
  ShoppingBag,
  Cpu,
  Sparkles,
} from 'lucide-react';

const ICON_MAP = {
  Globe,
  LayoutDashboard,
  Smartphone,
  Bot,
  Layers,
  ShoppingBag,
  Cpu,
  Sparkles,
};

export default function CategoryIcon({ name, className = 'w-5 h-5' }) {
  const Icon = ICON_MAP[name] || Sparkles;
  return <Icon className={className} aria-hidden="true" />;
}

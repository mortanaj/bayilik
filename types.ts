import { LucideIcon } from 'lucide-react';

export interface Feature {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface PricingTier {
  name: string;
  price: string;
  description: string;
  features: string[];
  highlighted?: boolean;
}

export interface ModuleItem {
  title: string;
  items: string[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
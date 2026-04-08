export interface NavItem {
  label: string;
  href: string;
}

export interface FeatureModule {
  id: string;
  name: string;
  href: string;
  description: string;
  icon: string;
  category: "booking" | "finance" | "team" | "growth";
  plans: ("Starter" | "Pro" | "Enterprise")[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  authorRole: string;
  category: string;
  readTime: number;
  content: string;
  image?: string;
}

export interface Integration {
  id: string;
  name: string;
  description: string;
  category: string;
  status: "live" | "coming-soon";
}

export interface ChangelogEntry {
  version: string;
  date: string;
  title: string;
  description: string;
  category: "feature" | "improvement" | "fix";
  features: string[];
}

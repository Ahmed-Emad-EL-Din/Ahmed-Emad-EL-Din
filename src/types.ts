export interface GitHubUser {
  login: string;
  id: number;
  avatar_url: string;
  html_url: string;
  name: string;
  company: string | null;
  blog: string | null;
  location: string | null;
  email: string | null;
  bio: string | null;
  twitter_username: string | null;
  public_repos: number;
  public_gists: number;
  followers: number;
  following: number;
  created_at: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  fork: boolean;
  created_at: string;
  updated_at: string;
  pushed_at: string;
  homepage: string | null;
  size: number;
  stargazers_count: number;
  watchers_count: number;
  language: string | null;
  forks_count: number;
  open_issues_count: number;
  license: { name: string } | null;
  topics?: string[];
}

export interface CustomSkills {
  name: string;
  category: 'frontend' | 'backend' | 'devops' | 'languages' | 'other';
  level: number; // 1-5 Or stars
}

export interface ContactDetails {
  email: string;
  linkedin: string;
  twitter: string;
  website: string;
  customMessage: string;
}

export interface SEOConfig {
  title: string;
  description: string;
  keywords: string;
  author: string;
}

export interface Article {
  id: string;
  title: string;
  description: string;
  cover_image: string;
  url: string;
  page_views_count: number;
  public_reactions_count: number;
  comments_count: number;
}

export type ProjectCategory =
  | 'ai-services'
  | 'bots-collaboration'
  | 'developer-tools'
  | 'infrastructure'
  | 'content-media';

export type ProjectStatus = 'live' | 'maintenance' | 'offline';

export interface Project {
  title: string;
  description: string;
  logo: string;
  link: string;
  slug: string;
  category: ProjectCategory;
  /** 默认视为 live；只有确实异常时才标注 */
  status?: ProjectStatus;
  /** 状态说明，例如“迁移中”“Render 休眠” */
  note?: string;
}

export interface Repo {
  id: number;
  name: string;
  description: string;
  language: string;
  watchers: number;
  forks: number;
  stargazers_count: number;
  html_url: string;
  homepage: string;
}

export interface User {
  login: string;
  avatar_url: string;
  public_repos: number;
  followers: number;
}

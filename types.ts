export interface VideoMetadata {
  id: string;
  url: string;
  thumbnailMaxRes: string;
  thumbnailStandard: string;
}

export interface GeneratedContent {
  titles: string[];
  description: string;
  tags: string[];
  hashtags: string[];
}

export enum TabOption {
  DOWNLOAD = 'DOWNLOAD',
  AI_TOOLS = 'AI_TOOLS',
}

export interface DownloadOption {
  format: 'MP4' | 'MP3' | 'JPG';
  quality: string;
  size: string;
  badge?: string;
}
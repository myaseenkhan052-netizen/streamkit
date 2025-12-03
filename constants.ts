import { DownloadOption } from './types';

export const DOWNLOAD_OPTIONS: DownloadOption[] = [
  { format: 'MP4', quality: '1080p', size: 'Unknown', badge: 'HD' },
  { format: 'MP4', quality: '720p', size: 'Unknown' },
  { format: 'MP3', quality: '320kbps', size: 'Unknown', badge: 'Audio' },
  { format: 'JPG', quality: 'Max Res', size: '~2MB', badge: 'Thumbnail' },
];

export const MOCK_LOADING_STEPS = [
  "Resolving URL...",
  "Extracting video manifest...",
  "Analyzing media streams...",
  "Preparing download..."
];

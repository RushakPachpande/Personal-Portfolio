import type { PortfolioDraft } from '@/lib/mergePortfolioDraft';

export const PREVIEW_DEVICES = [
  { id: 'mobile', label: 'Mobile', width: 390, height: 844 },
  { id: 'tablet', label: 'Tablet', width: 768, height: 1024 },
  { id: 'desktop', label: 'Desktop', width: 1280, height: 800 },
] as const;

export type PreviewDeviceId = (typeof PREVIEW_DEVICES)[number]['id'];

export type PreviewPathOption = {
  label: string;
  path: string;
};

export type StudioPreviewProps = {
  open: boolean;
  onClose: () => void;
  draft: PortfolioDraft;
  initialPath: string;
  extraPaths?: PreviewPathOption[];
  label?: string;
};

export function uniquePreviewPaths(
  initialPath: string,
  extraPaths: PreviewPathOption[],
  thisPageLabel: string
): PreviewPathOption[] {
  const paths: PreviewPathOption[] = [
    { label: thisPageLabel, path: initialPath },
    ...extraPaths,
  ];
  return paths.filter(
    (item, index) =>
      paths.findIndex((entry) => entry.path === item.path) === index
  );
}

// A same-origin iframe receives a snapshot by reference. No draft data in URLs,
// persistent storage or cross-window messages.
export type PreviewSession = {
  data: import('@/types/portfolio').PortfolioData;
  initialPath: string;
  terminal: boolean;
  onPath: (path: string) => void;
  navigate?: (path: string) => void;
};
export type PreviewFrame = HTMLIFrameElement & {
  studioSession?: PreviewSession;
};

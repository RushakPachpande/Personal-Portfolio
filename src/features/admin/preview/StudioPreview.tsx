import { lazy, Suspense, useState } from 'react';
import { usePortfolio } from '@/hooks/usePortfolio';
import { mergePortfolioDraft } from '@/lib/mergePortfolioDraft';
import type { StudioPreviewProps, PreviewSession } from './types';

const PreviewWorkbench = lazy(() => import('./PreviewWorkbench'));

export function StudioPreview(props: StudioPreviewProps) {
  return props.open ? <OpenPreview {...props} /> : null;
}

function OpenPreview({
  draft,
  initialPath,
  extraPaths = [],
  label = 'Public',
  onClose,
}: StudioPreviewProps) {
  const live = usePortfolio();
  const [path, setPath] = useState(initialPath);
  const [session] = useState<PreviewSession>(() => ({
    data: mergePortfolioDraft(live, draft),
    initialPath,
    terminal: draft.kind === 'terminal',
    onPath: setPath,
  }));
  return (
    <Suspense fallback={<p role="status">Opening preview…</p>}>
      <PreviewWorkbench
        session={session}
        path={path}
        label={label}
        extraPaths={extraPaths}
        onClose={onClose}
      />
    </Suspense>
  );
}

import { useLayoutEffect, useRef, useState } from 'react';
import { PreviewToolbar } from './PreviewToolbar';
import { PreviewViewport } from './PreviewViewport';
import {
  PREVIEW_DEVICES,
  uniquePreviewPaths,
  type PreviewDeviceId,
  type PreviewPathOption,
  type PreviewSession,
} from './types';

type Props = {
  session: PreviewSession;
  path: string;
  extraPaths: PreviewPathOption[];
  label: string;
  onClose: () => void;
};

export default function PreviewWorkbench({
  session,
  path,
  label,
  extraPaths,
  onClose,
}: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [device, setDevice] = useState<PreviewDeviceId>(() =>
    window.innerWidth < 768
      ? 'mobile'
      : window.innerWidth < 1200
        ? 'tablet'
        : 'desktop'
  );
  const [rotated, setRotated] = useState(false);
  const [fit, setFit] = useState(true);
  const preset = PREVIEW_DEVICES.find((item) => item.id === device)!;
  const width = rotated ? preset.height : preset.width;
  const height = rotated ? preset.width : preset.height;
  const pages = uniquePreviewPaths(
    session.initialPath,
    extraPaths,
    session.initialPath === '/' ? 'Home' : label
  );
  if (!pages.some((item) => item.path === path))
    pages.push({ path, label: path });

  useLayoutEffect(() => {
    const modal = dialog.current!;
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    modal.showModal();
    return () => {
      modal.close();
      document.documentElement.style.overflow = previous;
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-label={label + ' preview'}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-background p-0 text-foreground open:flex open:flex-col"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <PreviewToolbar
        label={label}
        pages={pages}
        path={path}
        onNavigate={(next) => session.navigate?.(next)}
        device={device}
        onDeviceChange={(next) => {
          setDevice(next);
          setRotated(false);
        }}
        width={width}
        height={height}
        onRotate={() => setRotated((value) => !value)}
        fit={fit}
        onFit={setFit}
        onClose={onClose}
      />
      <PreviewViewport
        session={session}
        width={width}
        height={height}
        fit={fit}
      />
    </dialog>
  );
}

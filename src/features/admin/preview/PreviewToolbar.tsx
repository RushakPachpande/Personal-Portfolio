import { Monitor, Smartphone, Tablet, RotateCw, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  PREVIEW_DEVICES,
  type PreviewDeviceId,
  type PreviewPathOption,
} from './types';

const icons = { mobile: Smartphone, tablet: Tablet, desktop: Monitor };
type Props = {
  label: string;
  device: PreviewDeviceId;
  onDeviceChange: (device: PreviewDeviceId) => void;
  pages: PreviewPathOption[];
  path: string;
  onNavigate: (path: string) => void;
  onClose: () => void;
  onRotate: () => void;
  fit: boolean;
  onFit: (fit: boolean) => void;
  width: number;
  height: number;
};

export function PreviewToolbar({
  label,
  device,
  onDeviceChange,
  pages,
  path,
  onNavigate,
  onClose,
  onRotate,
  fit,
  onFit,
  width,
  height,
}: Props) {
  return (
    <header className="grid shrink-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 border-b bg-card px-2 py-1 sm:px-4 md:grid-cols-[minmax(0,1fr)_auto_auto]">
      <div className="flex min-w-0 items-center gap-2">
        <span className="rounded-md bg-primary/15 px-2 py-1 font-mono text-xs text-electric-blue">
          Draft
        </span>
        {pages.length > 1 ? (
          <select
            aria-label="Preview page"
            className="h-11 min-w-0 max-w-full rounded-lg border bg-background px-2"
            value={path}
            onChange={(e) => onNavigate(e.target.value)}
          >
            {pages.map((item) => (
              <option key={item.path} value={item.path}>
                {item.label}
              </option>
            ))}
          </select>
        ) : (
          <h2 className="truncate font-display font-semibold">
            {label} preview
          </h2>
        )}
      </div>
      <div className="col-span-2 row-start-2 flex items-center justify-between gap-1 md:col-span-1 md:col-start-2 md:row-start-1 md:gap-3">
        <div
          role="group"
          aria-label="Device"
          className="flex rounded-lg border"
        >
          {PREVIEW_DEVICES.map((item) => {
            const Icon = icons[item.id];
            return (
              <Button
                key={item.id}
                type="button"
                aria-pressed={item.id === device}
                aria-label={item.label}
                title={item.label}
                variant={item.id === device ? 'default' : 'ghost'}
                className="h-11 min-w-11 px-2"
                onClick={() => onDeviceChange(item.id)}
              >
                <Icon />
                <span className="hidden lg:inline">{item.label}</span>
              </Button>
            );
          })}
        </div>
        <Button
          variant="ghost"
          aria-label="Rotate viewport"
          title="Rotate viewport"
          className="size-11"
          onClick={onRotate}
        >
          <RotateCw />
        </Button>
        <span className="hidden font-mono text-xs sm:inline">
          {width} × {height}
        </span>
        <select
          aria-label="Zoom"
          className="h-11 rounded-lg border bg-background px-2"
          value={fit ? 'fit' : 'actual'}
          onChange={(e) => onFit(e.target.value === 'fit')}
        >
          <option value="fit">Fit</option>
          <option value="actual">100%</option>
        </select>
      </div>
      <Button
        aria-label="Close preview"
        variant="outline"
        className="size-11"
        onClick={onClose}
      >
        <X />
      </Button>
    </header>
  );
}

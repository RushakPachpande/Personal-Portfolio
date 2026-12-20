import { useMediaFolder } from '@/features/admin/fields/useMediaFolder';
import { MediaPageControls } from '@/features/admin/fields/MediaPageControls';
import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { FolderOpen, Upload } from 'lucide-react';
import { uploadPortfolioFile } from '@/services/portfolio-admin';
import { MEDIA_BUCKET, publicMediaUrl } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { isImageFileName, isStorageFolder, joinMediaPath } from './media';

type MediaPickerProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedPath?: string;
  onSelect: (path: string) => void;
};

export function MediaPicker({
  open,
  onOpenChange,
  selectedPath,
  onSelect,
}: MediaPickerProps) {
  const queryClient = useQueryClient();
  const { prefix, setPrefix, query, crumbs, items, search, setSearch } =
    useMediaFolder(open);
  const [uploadError, setUploadError] = useState('');
  const [uploading, setUploading] = useState(false);
  const [pastedPath, setPastedPath] = useState('');
  const [choice, setChoice] = useState(selectedPath);
  async function onUpload(file: File) {
    if (uploading) return;
    setUploading(true);
    setUploadError('');
    try {
      const dest = joinMediaPath(
        prefix || 'uploads',
        `${Date.now()}-${file.name}`
      );
      await uploadPortfolioFile(MEDIA_BUCKET, dest, file);
      await queryClient.invalidateQueries({ queryKey: ['media'] });
      onSelect(dest);
      onOpenChange(false);
    } catch (error) {
      setUploadError(error instanceof Error ? error.message : 'Upload failed.');
    } finally {
      setUploading(false);
    }
  }

  function applyPath(path: string) {
    const next = path.trim().replace(/^\/+/, '');
    if (!next) return;
    onSelect(next);
    onOpenChange(false);
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="studio-ui flex flex-col gap-0 data-[side=right]:w-full data-[side=right]:sm:w-[min(100vw,36rem)]"
      >
        <SheetHeader className="shrink-0 border-b border-border/80 pr-12">
          <SheetTitle>Choose media</SheetTitle>
          <SheetDescription className="sr-only">
            Reuse a file already in storage, upload into this folder, or paste a
            known storage path. Selecting a file links it - it does not copy a
            new upload.
          </SheetDescription>
        </SheetHeader>
        <div className="grid min-h-0 flex-1 grid-cols-1 auto-rows-max content-start gap-3 overflow-y-auto overscroll-contain p-4">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <Button
              type="button"
              size="sm"
              variant="outline"
              title="Show the bucket root folder."
              onClick={() => {
                setPrefix('');
                setChoice(undefined);
              }}
            >
              Root
            </Button>
            {crumbs.map((crumb) => (
              <Button
                key={crumb.path}
                type="button"
                size="sm"
                variant="ghost"
                title={`Open folder ${crumb.path}.`}
                onClick={() => {
                  setPrefix(crumb.path);
                  setChoice(undefined);
                }}
              >
                / {crumb.label}
              </Button>
            ))}
          </div>
          <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-border px-4 py-6 text-center">
            <Upload className="text-electric-blue" />
            <p className="text-sm text-muted-foreground">
              Upload a new file into this folder, then attach it
            </p>
            <input
              type="file"
              disabled={uploading}
              accept="image/*,.svg"
              className="sr-only"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) void onUpload(file);
                event.target.value = '';
              }}
            />
          </label>
          <div className="flex gap-2">
            <Input
              value={pastedPath}
              onChange={(event) => setPastedPath(event.target.value)}
              placeholder="Paste storage path"
              aria-label="Paste storage path"
            />
            <Button
              type="button"
              variant="outline"
              title="Attach the pasted storage path without uploading."
              onClick={() => applyPath(pastedPath)}
            >
              Use path
            </Button>
          </div>
          {uploading && <p role="status">Uploading…</p>}
          {uploadError && <p role="alert">{uploadError}</p>}
          <Input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search this folder"
            placeholder="Search this folder"
          />
          {query.isPending ? (
            <p className="font-mono text-sm text-muted-foreground">
              Loading files…
            </p>
          ) : null}
          <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,7.75rem),1fr))] gap-3">
            {items.map((item) => {
              const folder = isStorageFolder(item);
              const path = joinMediaPath(prefix, item.name);
              const selected = choice === path;
              return (
                <li key={path}>
                  {folder ? (
                    <button
                      type="button"
                      className="studio-enter glass w-full rounded-xl p-3 text-left"
                      title={`Open folder ${item.name}.`}
                      onClick={() => {
                        setPrefix(path);
                        setChoice(undefined);
                      }}
                    >
                      <FolderOpen className="size-8 text-electric-blue" />
                      <p className="mt-2 truncate font-medium">{item.name}</p>
                      <p className="font-mono text-[11px] text-muted-foreground">
                        Folder
                      </p>
                    </button>
                  ) : (
                    <button
                      type="button"
                      className={cn(
                        'studio-enter glass flex w-full flex-col gap-2 rounded-xl p-3 text-left',
                        selected &&
                          'ring-2 ring-electric-blue/70 ring-offset-2 ring-offset-background'
                      )}
                      title={`Use ${path} on this field. The file stays in storage and is reused.`}
                      aria-pressed={selected}
                      onClick={() => setChoice(path)}
                    >
                      <div className="flex h-24 w-full items-center justify-center overflow-hidden rounded-lg bg-card">
                        {isImageFileName(item.name) ? (
                          <img
                            loading="lazy"
                            decoding="async"
                            src={publicMediaUrl(path)}
                            alt=""
                            className="max-h-full max-w-full object-contain"
                          />
                        ) : (
                          <span className="px-2 font-mono text-[10px] text-muted-foreground">
                            File
                          </span>
                        )}
                      </div>
                      <p className="max-w-full truncate font-mono text-[11px]">
                        {item.name}
                      </p>
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
          <MediaPageControls query={query} empty={!items.length} />
        </div>
        <div className="flex shrink-0 flex-wrap justify-end gap-2 border-t p-3 pb-[max(.75rem,env(safe-area-inset-bottom))]">
          {choice && (
            <span
              className="mr-auto max-w-full self-center truncate text-xs"
              title={choice}
            >
              {choice.split('/').pop()}
            </span>
          )}
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            disabled={!choice || uploading}
            onClick={() => choice && applyPath(choice)}
          >
            Use image
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}

import { useMediaFolder } from '@/features/admin/fields/useMediaFolder';
import { MediaPageControls } from '@/features/admin/fields/MediaPageControls';
import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { FolderOpen, Mail, Trash2, Upload } from 'lucide-react';
import {
  deleteContactSubmission,
  deleteMediaFile,
  fetchContactSubmissions,
  uploadPortfolioFile,
} from '@/services/portfolio-admin';
import { MEDIA_BUCKET, publicMediaUrl } from '@/lib/supabase';
import {
  isImageFileName,
  joinMediaPath,
  isStorageFolder,
  PageHeader,
} from '@/features/admin/fields';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function AdminSubmissionsPage() {
  const queryClient = useQueryClient();
  const query = useQuery({
    queryKey: ['contact-submissions'],
    queryFn: fetchContactSubmissions,
  });

  if (query.isPending) {
    return (
      <div className="flex flex-col gap-3">
        <div className="studio-skeleton h-8 w-40" />
        <div className="studio-skeleton h-32 w-full" />
      </div>
    );
  }
  if (query.isError) {
    return (
      <p className="text-sm text-destructive">Unable to load submissions.</p>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Inbox"
        description="Messages from the public contact form. Reply from your email client."
      />
      {query.data.length === 0 ? (
        <p className="text-sm text-muted-foreground">No messages yet.</p>
      ) : (
        <ul className="flex flex-col gap-4">
          {query.data.map((item) => (
            <li key={item.id} className="studio-enter glass rounded-2xl p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-display text-lg font-semibold">
                    {item.name}
                  </p>
                  <a
                    href={`mailto:${item.email}`}
                    title={`Open a mail client to reply to ${item.email}.`}
                    className="mt-1 inline-flex max-w-full items-center gap-1.5 text-sm text-electric-blue hover:underline"
                  >
                    <Mail className="size-3.5 shrink-0" />
                    <span className="min-w-0">{item.email}</span>
                  </a>
                  <p className="mt-1 font-mono text-xs text-muted-foreground">
                    {new Date(item.createdAt).toLocaleString()}
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  title="Permanently delete this submission from the inbox. This cannot be undone."
                  onClick={() => {
                    if (!window.confirm('Delete this message permanently?'))
                      return;
                    void deleteContactSubmission(item.id).then(() =>
                      queryClient.invalidateQueries({
                        queryKey: ['contact-submissions'],
                      })
                    );
                  }}
                >
                  <Trash2 data-icon="inline-start" />
                  Delete
                </Button>
              </div>
              <p className="mt-4 whitespace-pre-wrap text-sm text-muted-foreground">
                {item.message}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function AdminMediaPage() {
  const queryClient = useQueryClient();
  const { prefix, setPrefix, query, crumbs, items, search, setSearch } =
    useMediaFolder();
  const [uploadError, setUploadError] = useState('');
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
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
    } catch (error) {
      setUploadError(error instanceof Error ? error.message : 'Upload failed.');
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Media"
        description="Browse storage folders, preview files, and upload into the current folder. Files here can be reused from any image field."
      />
      <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
        <Button
          type="button"
          size="sm"
          variant="outline"
          title="Show the bucket root. Does not move files."
          onClick={() => setPrefix('')}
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
            onClick={() => setPrefix(crumb.path)}
          >
            / {crumb.label}
          </Button>
        ))}
      </div>
      <label
        title="Upload a file into the current folder. Existing files stay; this only adds a new object."
        className={`glass flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-dashed px-6 py-10 text-center ${dragOver ? 'border-electric-blue bg-secondary/40' : 'border-border'}`}
        onDragOver={(event) => {
          event.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragOver(false);
          const file = event.dataTransfer.files[0];
          if (file) void onUpload(file);
        }}
      >
        <Upload className="size-6 text-electric-blue" />
        <p className="text-sm text-muted-foreground">
          Drop a file here or click to upload into this folder
        </p>
        <input
          type="file"
          disabled={uploading}
          className="sr-only"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) void onUpload(file);
            event.target.value = '';
          }}
        />
      </label>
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
        <div className="grid gap-4 grid-cols-[repeat(auto-fill,minmax(min(100%,15rem),1fr))]">
          <div className="studio-skeleton h-40" />
          <div className="studio-skeleton h-40" />
          <div className="studio-skeleton h-40" />
        </div>
      ) : null}
      <ul className="grid gap-4 grid-cols-[repeat(auto-fill,minmax(min(100%,15rem),1fr))]">
        {items.map((item) => {
          const folder = isStorageFolder(item);
          const path = joinMediaPath(prefix, item.name);
          return (
            <li
              key={path}
              className="studio-enter glass flex flex-col gap-3 rounded-2xl p-4"
            >
              {folder ? (
                <button
                  type="button"
                  className="text-left"
                  title={`Open folder ${item.name}.`}
                  onClick={() => setPrefix(path)}
                >
                  <FolderOpen className="size-10 text-electric-blue" />
                  <p className="mt-3 font-medium">{item.name}</p>
                  <p className="font-mono text-xs text-muted-foreground">
                    Folder
                  </p>
                </button>
              ) : (
                <>
                  <div className="flex h-32 items-center justify-center overflow-hidden rounded-xl bg-card">
                    {isImageFileName(item.name) ? (
                      <img
                        loading="lazy"
                        decoding="async"
                        src={publicMediaUrl(path)}
                        alt=""
                        className="max-h-full max-w-full object-contain"
                      />
                    ) : (
                      <span>File</span>
                    )}
                  </div>
                  <p className="wrap-anywhere font-mono text-xs">{item.name}</p>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      title="Copy the storage path so you can paste it into an image field."
                      onClick={() => void navigator.clipboard.writeText(path)}
                    >
                      Copy path
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      title="Delete this file from storage. Fields still pointing at it will show a broken image."
                      onClick={() => {
                        if (
                          !window.confirm(
                            'Delete ' +
                              path +
                              ' permanently? Existing links will stop working.'
                          )
                        )
                          return;
                        void deleteMediaFile(path).then(() =>
                          queryClient.invalidateQueries({ queryKey: ['media'] })
                        );
                      }}
                    >
                      Delete
                    </Button>
                  </div>
                </>
              )}
            </li>
          );
        })}
      </ul>
      <MediaPageControls query={query} empty={!items.length} />
    </div>
  );
}

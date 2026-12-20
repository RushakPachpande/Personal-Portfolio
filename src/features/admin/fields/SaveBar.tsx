import { Ellipsis, Eye, Trash2 } from 'lucide-react';
import { DropdownMenu } from 'radix-ui';
import { Button } from '@/components/ui/button';

type SaveBarProps = {
  onSave: () => void;
  onDiscard?: () => void;
  onPreview?: () => void;
  status?: string;
  saving?: boolean;
  dirty?: boolean;
  destructiveLabel?: string;
  onDestructive?: () => void;
};

export function SaveBar({
  onSave,
  onDiscard,
  onPreview,
  status,
  saving,
  dirty,
  destructiveLabel = 'Delete',
  onDestructive,
}: SaveBarProps) {
  function remove() {
    if (
      window.confirm(destructiveLabel + ' permanently? This cannot be undone.')
    )
      onDestructive?.();
  }
  const message =
    dirty && (!status || status.startsWith('Saved.'))
      ? 'Unsaved changes'
      : status;
  return (
    <div className="@container sticky bottom-0 z-20 rounded-xl border bg-background/95 px-2 pt-2 pb-[max(.5rem,env(safe-area-inset-bottom))] backdrop-blur">
      {message && (
        <p
          role="status"
          className="mb-2 max-h-[20dvh] overflow-auto px-1 text-xs wrap-anywhere text-muted-foreground"
        >
          {dirty && (
            <span
              aria-hidden="true"
              className="mr-2 inline-block size-2 rounded-full bg-amber-500"
            />
          )}
          {message}
        </p>
      )}
      <div className="flex items-center justify-end gap-1.5 @min-[35rem]:gap-3">
        {(onDiscard || onDestructive) && (
          <DropdownMenu.Root modal={false}>
            <DropdownMenu.Trigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="@min-[35rem]:hidden"
                disabled={saving}
                aria-label="More actions"
              >
                <Ellipsis />
              </Button>
            </DropdownMenu.Trigger>
            <DropdownMenu.Portal>
              <DropdownMenu.Content
                side="top"
                align="start"
                sideOffset={6}
                className="z-50 min-w-44 rounded-xl border bg-popover p-1 text-sm text-popover-foreground shadow-lg"
              >
                {onDiscard && (
                  <DropdownMenu.Item
                    className="cursor-pointer rounded-lg p-3 focus:bg-muted"
                    onSelect={onDiscard}
                  >
                    Discard changes
                  </DropdownMenu.Item>
                )}
                {onDestructive && (
                  <DropdownMenu.Item
                    className="cursor-pointer rounded-lg p-3 text-destructive focus:bg-muted"
                    onSelect={remove}
                  >
                    {destructiveLabel}
                  </DropdownMenu.Item>
                )}
              </DropdownMenu.Content>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>
        )}
        {onDestructive && (
          <Button
            className="mr-auto hidden text-destructive @min-[35rem]:inline-flex"
            disabled={saving}
            variant="ghost"
            onClick={remove}
          >
            <Trash2 />
            {destructiveLabel}
          </Button>
        )}
        {onDiscard && (
          <Button
            variant="ghost"
            className="hidden @min-[35rem]:inline-flex"
            disabled={saving}
            onClick={onDiscard}
          >
            Discard
          </Button>
        )}
        {onPreview && (
          <Button
            variant="outline"
            className="min-w-0 flex-1 px-1 @min-[35rem]:flex-none @min-[35rem]:px-4"
            onClick={onPreview}
            disabled={saving}
          >
            <Eye className="hidden @min-[19rem]:block" />
            Preview
          </Button>
        )}
        <Button
          className="min-w-0 flex-[1.25] px-1 @min-[35rem]:flex-none @min-[35rem]:px-4"
          disabled={saving}
          onClick={onSave}
        >
          {saving ? 'Saving…' : 'Save changes'}
        </Button>
      </div>
    </div>
  );
}

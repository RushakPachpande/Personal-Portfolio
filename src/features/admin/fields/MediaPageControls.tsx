import { Button } from '@/components/ui/button';
import type { useMediaFolder } from './useMediaFolder';

export function MediaPageControls({
  query,
  empty,
}: {
  query: ReturnType<typeof useMediaFolder>['query'];
  empty: boolean;
}) {
  if (query.isError)
    return (
      <div role="alert">
        Could not load files.{' '}
        <Button
          variant="outline"
          onClick={() =>
            void (query.isFetchNextPageError
              ? query.fetchNextPage()
              : query.refetch())
          }
        >
          Retry
        </Button>
      </div>
    );
  if (query.hasNextPage)
    return (
      <Button
        variant="outline"
        disabled={query.isFetching}
        onClick={() => void query.fetchNextPage()}
      >
        {query.isFetching ? 'Loading…' : 'Load more'}
      </Button>
    );
  if (empty && !query.isPending)
    return (
      <p role="status" className="text-sm text-muted-foreground">
        No files found.
      </p>
    );
  return null;
}

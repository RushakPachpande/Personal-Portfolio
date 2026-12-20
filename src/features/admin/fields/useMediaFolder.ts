import { useState } from 'react';
import { useInfiniteQuery } from '@tanstack/react-query';
import { listMediaFiles, mediaPageSize } from '@/services/portfolio-admin';

export function useMediaFolder(enabled = true) {
  const [prefix, setFolder] = useState('');
  const [search, setSearch] = useState('');
  function setPrefix(value: string) {
    setSearch('');
    setFolder(value);
  }
  const term = search.trim();
  const query = useInfiniteQuery({
    queryKey: ['media', 'folder', prefix, term],
    queryFn: ({ pageParam }) => listMediaFiles(prefix, pageParam, term),
    initialPageParam: 0,
    getNextPageParam: (last, _, offset) =>
      last.length === mediaPageSize ? offset + mediaPageSize : undefined,
    enabled,
    staleTime: 30000,
  });
  const parts = prefix.split('/').filter(Boolean);
  const crumbs = parts.map((label, index) => ({
    label,
    path: parts.slice(0, index + 1).join('/'),
  }));
  const items = (query.data?.pages.flat() ?? []).filter(
    (item) => item.name && item.name !== '.emptyFolderPlaceholder'
  );
  return { prefix, setPrefix, search, setSearch, query, crumbs, items };
}

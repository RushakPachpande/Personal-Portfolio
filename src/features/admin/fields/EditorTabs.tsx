type Tab<T> = { id: T; label?: string; description: string };

export function EditorTabs<T extends string>({
  items,
  value,
  onChange,
}: {
  items: readonly Tab<T>[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div className="flex flex-col gap-2">
      <select
        aria-label="Editor section"
        className="w-full rounded-lg border border-primary bg-card px-3 @min-[53rem]/editor:hidden"
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
      >
        {items.map((item) => (
          <option key={item.id} value={item.id}>
            {item.label ?? item.id}
          </option>
        ))}
      </select>
      <div
        role="group"
        aria-label="Editor sections"
        className="hidden flex-wrap gap-x-3 border-b @min-[53rem]/editor:flex"
      >
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            className="min-h-11 border-b-2 border-transparent px-1 text-sm text-muted-foreground hover:text-foreground aria-pressed:border-primary aria-pressed:text-foreground"
            aria-pressed={value === item.id}
            onClick={() => onChange(item.id)}
          >
            {item.label ?? item.id}
          </button>
        ))}
      </div>
      <p className="text-sm text-muted-foreground">
        {items.find((item) => item.id === value)?.description}
      </p>
    </div>
  );
}

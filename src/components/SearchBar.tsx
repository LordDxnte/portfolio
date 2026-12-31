type Props = {
  onSearchInput: (e: Event) => void
  query: () => string
  setQuery: (value: string) => void
  placeholderText: string
}

export default function SearchBar({ onSearchInput, query, setQuery, placeholderText }: Props) {
  return (
    <div class="relative">
      <svg class="absolute size-5 left-3 top-1/2 -translate-y-1/2 stroke-[var(--accent-gold)] pointer-events-none" aria-hidden="true">
        <use href="/ui.svg#search" />
      </svg>
      <input
        name="search"
        type="text"
        value={query()}
        onInput={onSearchInput}
        autocomplete="off"
        spellcheck={false}
        placeholder={placeholderText}
        class="w-full pl-10 pr-10 py-2 rounded-none outline-none font-sans text-[15px] bg-[var(--bg-surface)] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] border-2 border-[var(--border-subtle)] focus:border-[var(--accent-gold)] transition-colors duration-150"
      />
      {query().length > 0 && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => setQuery("")}
          class="absolute flex justify-center items-center h-full w-10 right-0 top-0 stroke-[var(--text-secondary)] hover:stroke-[var(--accent-crimson)]"
        >
          <svg class="size-4">
            <use href="/ui.svg#x" />
          </svg>
        </button>
      )}
    </div>
  )
}

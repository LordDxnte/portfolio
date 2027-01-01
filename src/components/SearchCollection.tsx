import type { CollectionEntry } from "astro:content"
import { createEffect, createSignal, For, onMount } from "solid-js"
import Fuse from "fuse.js"
import ArrowCard from "@components/ArrowCard"
import { cn } from "@lib/utils"
import SearchBar from "@components/SearchBar"

type Props = {
  entry_name: string
  tags: string[]
  data: CollectionEntry<"projects">[]
}

export default function SearchCollection({ entry_name, data, tags }: Props) {
  const [query, setQuery] = createSignal("")
  const [filter, setFilter] = createSignal(new Set<string>())
  const [collection, setCollection] = createSignal<CollectionEntry<"projects">[]>([])
  const [newestFirst, setNewestFirst] = createSignal(false)

  const fuse = new Fuse(data, {
    keys: ["slug", "data.title", "data.summary", "data.tags"],
    includeMatches: true,
    minMatchCharLength: 2,
    threshold: 0.4,
  })

  createEffect(() => {
    const filtered = (query().length < 2
      ? data
      : fuse.search(query()).map((result) => result.item)
    ).filter((entry) =>
      Array.from(filter()).every((value) =>
        entry.data.tags.some((tag: string) =>
          tag.toLowerCase() === String(value).toLowerCase()
        )
      )
    )
    setCollection(newestFirst()
      ? [...filtered].sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
      : filtered
    )
  })

  function toggleNewestFirst() {
    setNewestFirst(!newestFirst())
  }

  function toggleTag(tag: string) {
    setFilter((prev) =>
      new Set(prev.has(tag)
        ? [...prev].filter((t) => t !== tag)
        : [...prev, tag]
      )
    )
  }

  function clearFilters() {
    setFilter(new Set<string>())
  }

  const onSearchInput = (e: Event) => {
    const target = e.target as HTMLInputElement
    setQuery(target.value)
  }

  onMount(() => {
    const wrapper = document.getElementById("search-collection-wrapper")
    if (wrapper) {
      wrapper.style.minHeight = "unset"
    }
  })

  return (
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
      {/* Control Panel */}
      <div class="col-span-3 sm:col-span-1">
        <div class="sticky top-24 mt-7">
          <SearchBar onSearchInput={onSearchInput} query={query} setQuery={setQuery} placeholderText={`Search ${entry_name}`} />

          <div class="relative flex flex-row justify-between items-center w-full my-4">
            <p class="font-pixel text-[11px] uppercase tracking-wider text-[var(--accent-gold)]">Tags</p>
            {filter().size > 0 && (
              <button
                type="button"
                aria-label="Clear tag filters"
                onClick={clearFilters}
                class="flex justify-center items-center size-7 stroke-[var(--text-secondary)] hover:stroke-[var(--accent-crimson)]"
              >
                <svg class="size-4">
                  <use href="/ui.svg#x" />
                </svg>
              </button>
            )}
          </div>

          <ul class="flex flex-wrap sm:flex-col gap-2">
            <For each={tags}>
              {(tag) => {
                const isSelected = () => filter().has(tag)
                return (
                  <li class="sm:w-full">
                    <button
                      type="button"
                      onClick={() => toggleTag(tag)}
                      class={cn(
                        "w-full px-2.5 py-1.5 rounded-none border-2",
                        "flex gap-2 items-center font-pixel text-[10px] uppercase tracking-wide",
                        "transition-all duration-150 ease-in-out",
                        isSelected()
                          ? "bg-[var(--accent-crimson-deep)] border-[var(--accent-gold)] text-[#f4efe6]"
                          : "bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent-gold)] hover:text-[var(--text-primary)]"
                      )}
                    >
                      <svg
                        class={cn(
                          "shrink-0 size-4 fill-current",
                          isSelected() ? "text-[var(--accent-gold)]" : "text-[var(--text-secondary)]"
                        )}
                      >
                        <use href="/ui.svg#square" class={cn(!isSelected() ? "block" : "hidden")} />
                        <use href="/ui.svg#square-check" class={cn(isSelected() ? "block" : "hidden")} />
                      </svg>
                      <span class="truncate block min-w-0">
                        {tag}
                      </span>
                    </button>
                  </li>
                )
              }}
            </For>
          </ul>
        </div>
      </div>

      {/* Projects List */}
      <div class="col-span-3 sm:col-span-2">
        <div class="flex flex-col">
          <div class="flex justify-between items-center flex-row mb-3">
            <div class="font-pixel text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
              Showing {collection().length} of {data.length} {entry_name}
            </div>
            <button
              type="button"
              onClick={toggleNewestFirst}
              class="flex flex-row items-center gap-1.5 font-pixel text-[10px] uppercase tracking-wider stroke-current text-[var(--accent-gold)] hover:text-[var(--accent-crimson)] transition-colors duration-150"
            >
              <span>{newestFirst() ? "Newest" : "Featured"}</span>
              <svg class="size-4">
                <use href="/ui.svg#sort-descending" class={newestFirst() ? "block" : "hidden"} />
                <use href="/ui.svg#sort-ascending" class={newestFirst() ? "hidden" : "block"} />
              </svg>
            </button>
          </div>
          <ul class="flex flex-col gap-4">
            {collection().map((entry) => (
              <li>
                <ArrowCard entry={entry} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

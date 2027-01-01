import { formatDate, truncateText } from "@lib/utils"
import type { CollectionEntry } from "astro:content"

type Props = {
  entry: CollectionEntry<"projects">
  pill?: boolean
}

export default function ArrowCard({ entry, pill }: Props) {
  return (
    <a
      href={`/${entry.collection}/${entry.slug}`}
      class="group pixel-panel pixel-panel-interactive block"
    >
      {entry.data.image
        ? <img
            src={entry.data.image}
            alt={entry.data.imageAlt ?? ""}
            loading="lazy"
            decoding="async"
            class="w-full aspect-[16/8] object-cover object-top border-b-2 border-[var(--border-subtle)]"
          />
        : <div class="project-fallback" aria-hidden="true">
            <span class="project-fallback-eclipse" />
          </div>
      }

      <div class="p-5 gap-4 flex items-center">
        <div class="w-full">
          <div class="flex flex-wrap items-center gap-2">
            {pill &&
              <span class="pixel-badge-crimson">
                project
              </span>
            }
            <span class="font-pixel text-[10px] uppercase tracking-wider text-[var(--accent-gold)]">
              {formatDate(entry.data.date)}
            </span>
          </div>

          <div class="font-display text-lg font-bold tracking-wide mt-2.5 text-[var(--text-primary)] group-hover:text-[var(--accent-gold)] transition-colors duration-200 line-clamp-2">
            {entry.data.title}
          </div>

          <div class="text-[15px] leading-relaxed text-[var(--text-secondary)] mt-1.5 line-clamp-3">
            {entry.data.summary}
          </div>

          <ul class="flex flex-wrap mt-4 gap-2">
            {entry.data.tags.map((tag: string, index: number) => (
              <li
                class={
                  index === 0
                    ? "pixel-badge border-[var(--accent-crimson)]"
                    : "pixel-badge"
                }
              >
                {truncateText(tag, 20)}
              </li>
            ))}
          </ul>
        </div>

        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke-width="2.5"
          stroke-linecap="square"
          stroke-linejoin="miter"
          class="shrink-0 stroke-[var(--text-secondary)] group-hover:stroke-[var(--accent-gold)] transition-colors duration-200"
          aria-hidden="true"
        >
          <line x1="5" y1="12" x2="19" y2="12" class="scale-x-0 group-hover:scale-x-100 translate-x-3 group-hover:translate-x-0 transition-all duration-200 ease-in-out" />
          <polyline points="12 5 19 12 12 19" class="translate-x-0 group-hover:translate-x-1 transition-all duration-200 ease-in-out" />
        </svg>
      </div>
    </a>
  )
}

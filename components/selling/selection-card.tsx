import type { ReactNode } from "react"

type SelectionCardProps = {
  title: string
  description?: string
  meta?: string
  selected?: boolean
  onClick: () => void
  children?: ReactNode
}

export function SelectionCard({
  title,
  description,
  meta,
  selected = false,
  onClick,
  children,
}: SelectionCardProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`group flex min-h-28 w-full flex-col justify-between rounded-2xl border p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
        selected
          ? "border-primary bg-primary/5 shadow-sm"
          : "border-border bg-card hover:-translate-y-0.5 hover:border-foreground/30 hover:shadow-sm"
      }`}
    >
      <span className="flex w-full items-start justify-between gap-3">
        <span className="flex min-w-0 items-center gap-3">
          {children}
          <span className="min-w-0">
            <span className="block truncate font-semibold text-foreground">{title}</span>
            {description ? (
              <span className="mt-1 block text-xs text-muted-foreground">{description}</span>
            ) : null}
          </span>
        </span>
        <span
          aria-hidden="true"
          className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border text-xs ${
            selected
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border text-transparent"
          }`}
        >
          ✓
        </span>
      </span>
      {meta ? <span className="mt-4 text-xs font-medium text-muted-foreground">{meta}</span> : null}
    </button>
  )
}

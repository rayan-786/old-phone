type FlowProgressProps = {
  currentStep: number
  steps: string[]
}

export function FlowProgress({ currentStep, steps }: FlowProgressProps) {
  return (
    <nav aria-label="Selling progress" className="mb-8">
      <ol className="flex items-center gap-2 sm:gap-3">
        {steps.map((step, index) => {
          const isCurrent = index === currentStep
          const isComplete = index < currentStep

          return (
            <li key={step} className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
              <div className="flex min-w-0 items-center gap-2">
                <span
                  aria-current={isCurrent ? "step" : undefined}
                  className={`flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-colors ${
                    isCurrent || isComplete
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {isComplete ? "✓" : index + 1}
                </span>
                <span
                  className={`hidden truncate text-xs font-medium sm:block ${
                    isCurrent ? "text-foreground" : "text-muted-foreground"
                  }`}
                >
                  {step}
                </span>
              </div>
              {index < steps.length - 1 ? (
                <span
                  aria-hidden="true"
                  className={`h-px min-w-3 flex-1 ${
                    index < currentStep ? "bg-primary" : "bg-border"
                  }`}
                />
              ) : null}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

import type { ConditionKey, ConditionQuestion } from "@/lib/types"

type ConditionStepProps = {
  questions: ConditionQuestion[]
  answers: Record<string, ConditionKey>
  onChange: (questionId: string, answer: ConditionKey) => void
}

export function ConditionStep({ questions, answers, onChange }: ConditionStepProps) {
  return (
    <div className="space-y-8">
      {questions.map((question, questionIndex) => (
        <fieldset key={question.id} className="space-y-3">
          <legend className="text-base font-semibold text-foreground">
            <span className="mr-2 text-sm text-muted-foreground">0{questionIndex + 1}</span>
            {question.title}
          </legend>
          <p className="text-sm text-muted-foreground">{question.description}</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {question.options.map((option) => {
              const selected = answers[question.id] === option.key
              return (
                <label
                  key={option.key}
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition-colors focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 ${
                    selected
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-foreground/30"
                  }`}
                >
                  <input
                    type="radio"
                    name={question.id}
                    value={option.key}
                    checked={selected}
                    onChange={() => onChange(question.id, option.key)}
                    className="mt-1 size-4 accent-primary"
                  />
                  <span>
                    <span className="block text-sm font-medium">{option.label}</span>
                    <span className="mt-0.5 block text-xs text-muted-foreground">
                      {option.description}
                    </span>
                  </span>
                </label>
              )
            })}
          </div>
        </fieldset>
      ))}
    </div>
  )
}

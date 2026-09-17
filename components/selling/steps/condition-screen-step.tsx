"use client"

import { ArrowLeft, ArrowRight, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { conditionQuestions } from "@/lib/catalog"
import type { ConditionKey, PhoneModel } from "@/lib/types"

type ConditionScreenStepProps = {
  model: PhoneModel
  selectedCondition: ConditionKey
  onSelectCondition: (condition: ConditionKey) => void
  onContinue: () => void
  onBack: () => void
}

export function ConditionScreenStep({
  model,
  selectedCondition,
  onSelectCondition,
  onContinue,
  onBack,
}: ConditionScreenStepProps) {
  const screenQuestion = conditionQuestions[0]

  return (
    <Card className="rounded-3xl border-zinc-200 shadow-sm">
      <CardHeader className="border-b pb-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-emerald-600 uppercase tracking-wider">
              Sell &gt; {model.name} &gt; Condition
            </p>
            <CardTitle className="text-xl font-bold sm:text-2xl mt-0.5">
              Device Condition
            </CardTitle>
          </div>
          <span className="text-xs font-bold text-zinc-500">Step 1 of 6 (17%)</span>
        </div>
        {/* Progress bar */}
        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-zinc-100">
          <div className="h-full bg-emerald-500 rounded-full w-[17%]" />
        </div>
      </CardHeader>
      <CardContent className="p-4 sm:p-6 space-y-5">
        <h3 className="text-base font-bold text-zinc-900">What is the condition of your screen?</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          {screenQuestion.options.map((option) => {
            const isSelected = selectedCondition === option.key
            return (
              <button
                key={option.key}
                onClick={() => onSelectCondition(option.key as ConditionKey)}
                className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition-all ${
                  isSelected
                    ? "border-emerald-500 bg-emerald-50/70 ring-2 ring-emerald-500/20"
                    : "border-zinc-200 bg-white hover:border-emerald-400"
                }`}
              >
                <div
                  className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border ${
                    isSelected
                      ? "border-emerald-600 bg-emerald-600 text-white"
                      : "border-zinc-300"
                  }`}
                >
                  {isSelected && <Check className="size-3 stroke-[3]" />}
                </div>
                <div>
                  <p className="font-bold text-zinc-900 text-sm">{option.label}</p>
                  <p className="text-xs text-zinc-500 mt-1 leading-relaxed">{option.description}</p>
                </div>
              </button>
            )
          })}
        </div>

        <div className="flex items-center justify-between pt-4 border-t">
          <Button variant="outline" onClick={onBack}>
            <ArrowLeft className="mr-2 size-4" /> Back
          </Button>
          <Button
            onClick={onContinue}
            className="bg-emerald-600 hover:bg-emerald-500 font-bold px-7 rounded-xl"
          >
            Next <ArrowRight className="ml-2 size-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

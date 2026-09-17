"use client"

import { ArrowLeft, ArrowRight, Check, Smartphone } from "lucide-react"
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
    <Card className="rounded-3xl border-zinc-200 shadow-md bg-white overflow-hidden">
      <CardHeader className="border-b border-zinc-100 bg-[#F4F8F8] p-5 sm:p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-extrabold text-[#00B5B5] uppercase tracking-wider flex items-center gap-1">
              <Smartphone className="size-3.5" /> Condition Assessment • 1 of 3
            </p>
            <CardTitle className="text-xl font-black text-[#121926] sm:text-2xl mt-0.5">
              Screen Condition ({model.name})
            </CardTitle>
          </div>
          <span className="text-xs font-bold text-zinc-500 bg-white px-3 py-1 rounded-full border border-zinc-200">
            33% Complete
          </span>
        </div>
        {/* Cashify Progress bar */}
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-zinc-200/80">
          <div className="h-full bg-[#00B5B5] rounded-full w-[33%] transition-all duration-300" />
        </div>
      </CardHeader>

      <CardContent className="p-4 sm:p-6 space-y-6">
        <h3 className="text-base font-black text-[#121926]">What is the current condition of your display screen?</h3>
        <div className="grid gap-3.5 sm:grid-cols-2">
          {screenQuestion.options.map((option) => {
            const isSelected = selectedCondition === option.key
            return (
              <button
                key={option.key}
                onClick={() => onSelectCondition(option.key as ConditionKey)}
                className={`flex items-start gap-3.5 rounded-3xl border p-4.5 text-left transition-all cursor-pointer ${
                  isSelected
                    ? "border-[#00B5B5] bg-[#E6F7F7]/70 ring-2 ring-[#00B5B5]/30 shadow-md scale-102"
                    : "border-zinc-200 bg-white hover:border-[#00B5B5] hover:shadow-md"
                }`}
              >
                <div
                  className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    isSelected
                      ? "border-[#00B5B5] bg-[#00B5B5] text-white"
                      : "border-zinc-300 bg-white"
                  }`}
                >
                  {isSelected && <Check className="size-3.5 stroke-[3]" />}
                </div>
                <div>
                  <p className="font-extrabold text-[#121926] text-sm">{option.label}</p>
                  <p className="text-xs text-zinc-500 mt-1 leading-relaxed font-medium">{option.description}</p>
                </div>
              </button>
            )
          })}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-zinc-100">
          <Button variant="outline" onClick={onBack} className="border-zinc-200 text-xs font-bold rounded-xl">
            <ArrowLeft className="mr-2 size-4" /> Back
          </Button>
          <Button
            onClick={onContinue}
            className="bg-[#00B5B5] hover:bg-[#009E9E] text-white font-extrabold px-8 h-11 rounded-xl text-xs shadow-md shadow-[#00B5B5]/20"
          >
            Next: Body Condition <ArrowRight className="ml-2 size-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import type { TourStep } from "@/lib/tours"

export function PageTour({ steps, onFinish }: { steps: TourStep[]; onFinish: () => void }) {
  const [index, setIndex] = useState(0)
  const step = steps[index]
  const isLast = index === steps.length - 1

  useEffect(() => {
    if (!step || step.target === "body") return
    const target = document.querySelector(step.target)
    if (!target) return

    target.setAttribute("data-tour-highlight", "")
    target.scrollIntoView({ block: "center", inline: "nearest" })
    return () => target.removeAttribute("data-tour-highlight")
  }, [step])

  if (!step) return null

  return (
    <Dialog open modal={false} onOpenChange={(open) => { if (!open) onFinish() }}>
      <DialogContent
        className="top-auto bottom-20 z-[60] w-[calc(100%-2rem)] translate-y-0 rounded-xl sm:bottom-6"
        onInteractOutside={(event) => event.preventDefault()}
      >
        <DialogTitle>Page tour</DialogTitle>
        <DialogDescription aria-live="polite">
          <span className="mb-2 block text-xs tabular-nums">{index + 1} of {steps.length}</span>
          {step.content}
        </DialogDescription>
        <div className="flex flex-wrap items-center justify-end gap-2">
          <Button className="mr-auto min-h-11" variant="ghost" onClick={onFinish}>Skip</Button>
          <Button className="min-h-11" variant="outline" disabled={index === 0} onClick={() => setIndex(index - 1)}>Back</Button>
          <Button className="min-h-11" onClick={isLast ? onFinish : () => setIndex(index + 1)}>
            {isLast ? "Finish" : "Next"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

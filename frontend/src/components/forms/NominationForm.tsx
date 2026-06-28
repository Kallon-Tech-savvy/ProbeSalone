'use client'

import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ArrowRight, CheckCircle2, ChevronLeft } from 'lucide-react'
import { cn } from '@/lib/utils'

const steps = [
  { id: 1, title: 'Identity', description: 'Who are we recognizing?' },
  { id: 2, title: 'Impact', description: 'What have they built?' },
  { id: 3, title: 'Evidence', description: 'Proof of leadership.' },
]

export const NominationForm = () => {
  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleNext = () => setCurrentStep(prev => Math.min(prev + 1, steps.length))
  const handlePrev = () => setCurrentStep(prev => Math.max(prev - 1, 1))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSuccess(true)
    }, 1500)
  }

  if (isSuccess) {
    return (
      <div className="text-center py-20 animate-in fade-in zoom-in duration-500">
        <div className="w-24 h-24 bg-salone-green/10 text-salone-green rounded-full flex items-center justify-center mx-auto mb-8">
          <CheckCircle2 className="w-12 h-12" />
        </div>
        <h2 className="text-4xl font-sora font-bold text-navy mb-4">Nomination Received</h2>
        <p className="editorial-text text-xl text-navy/60 max-w-md mx-auto mb-10">
          Thank you for helping us discover the next generation. Our editorial team will review the evidence and reach out if successful.
        </p>
        <Button variant="navy" size="lg" className="rounded-2xl h-16 px-12" onClick={() => window.location.href = '/'}>
          Return Home
        </Button>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Progress Stepper */}
      <div className="flex justify-between mb-16 px-4">
        {steps.map((step) => (
          <div key={step.id} className="flex flex-col items-center gap-4 relative">
            <div className={cn(
              "w-12 h-12 rounded-2xl flex items-center justify-center font-bold font-sora transition-all duration-500",
              currentStep === step.id ? "bg-navy text-white scale-110 shadow-xl" :
              currentStep > step.id ? "bg-salone-green text-white" : "bg-soft-grey text-navy/30"
            )}>
              {currentStep > step.id ? <CheckCircle2 className="w-6 h-6" /> : step.id}
            </div>
            <div className="hidden md:block text-center">
               <div className="text-xs font-bold uppercase tracking-widest text-navy">{step.title}</div>
               <div className="text-[10px] font-medium text-navy/40 uppercase tracking-widest">{step.description}</div>
            </div>
            {step.id < steps.length && (
              <div className="hidden md:block absolute top-6 left-12 w-[calc(100vw/6)] h-[2px] bg-soft-grey -z-10">
                <div className={cn(
                  "h-full bg-salone-green transition-all duration-500",
                  currentStep > step.id ? "w-full" : "w-0"
                )}></div>
              </div>
            )}
          </div>
        ))}
      </div>

      <Card className="border-none shadow-2xl rounded-[2.5rem] overflow-hidden">
        <CardContent className="p-8 md:p-16">
          <form onSubmit={handleSubmit} className="space-y-12">
            {currentStep === 1 && (
              <div className="space-y-8 animate-in slide-in-from-right-8 duration-500">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-xs font-bold uppercase tracking-widest text-navy">Nominee Full Name</label>
                    <input type="text" placeholder="e.g. Mariama Koroma" className="w-full h-16 px-6 rounded-2xl bg-soft-grey border-none focus:ring-4 focus:ring-salone-green/10 transition-all font-medium" required />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-bold uppercase tracking-widest text-navy">Age</label>
                    <input type="number" placeholder="Must be under 25" className="w-full h-16 px-6 rounded-2xl bg-soft-grey border-none focus:ring-4 focus:ring-salone-green/10 transition-all font-medium" required />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-bold uppercase tracking-widest text-navy">Location</label>
                  <input type="text" placeholder="City or Region in Sierra Leone" className="w-full h-16 px-6 rounded-2xl bg-soft-grey border-none focus:ring-4 focus:ring-salone-green/10 transition-all font-medium" required />
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-8 animate-in slide-in-from-right-8 duration-500">
                <div className="space-y-3">
                  <label className="text-xs font-bold uppercase tracking-widest text-navy">Category</label>
                  <select className="w-full h-16 px-6 rounded-2xl bg-soft-grey border-none focus:ring-4 focus:ring-salone-green/10 transition-all font-medium appearance-none">
                    <option>Public Leadership</option>
                    <option>Enterprise</option>
                    <option>Creative Economy</option>
                    <option>Technology & Innovation</option>
                    <option>Community Impact</option>
                  </select>
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-bold uppercase tracking-widest text-navy">One-Line Proof of Impact</label>
                  <input type="text" placeholder="Briefly summarize their achievement" className="w-full h-16 px-6 rounded-2xl bg-soft-grey border-none focus:ring-4 focus:ring-salone-green/10 transition-all font-medium" required />
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-8 animate-in slide-in-from-right-8 duration-500">
                <div className="space-y-3">
                  <label className="text-xs font-bold uppercase tracking-widest text-navy">Full Narrative & Evidence</label>
                  <textarea rows={6} placeholder="Tell us the story. Mention specific numbers, projects, and character traits." className="w-full p-6 rounded-2xl bg-soft-grey border-none focus:ring-4 focus:ring-salone-green/10 transition-all font-medium resize-none" required></textarea>
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-bold uppercase tracking-widest text-navy">Social Proof Link (URL)</label>
                  <input type="url" placeholder="LinkedIn, News Article, or Portfolio" className="w-full h-16 px-6 rounded-2xl bg-soft-grey border-none focus:ring-4 focus:ring-salone-green/10 transition-all font-medium" />
                </div>
              </div>
            )}

            <div className="flex flex-col md:flex-row gap-4 pt-8">
              {currentStep > 1 && (
                <Button type="button" variant="outline" size="lg" className="h-16 rounded-2xl flex-1 border-navy/10" onClick={handlePrev}>
                  <ChevronLeft className="mr-2 w-5 h-5" /> Back
                </Button>
              )}
              {currentStep < steps.length ? (
                <Button type="button" variant="navy" size="lg" className="h-16 rounded-2xl flex-1" onClick={handleNext}>
                  Continue <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              ) : (
                <Button type="submit" variant="gold" size="lg" className="h-16 rounded-2xl flex-1" disabled={isSubmitting}>
                  {isSubmitting ? 'Submitting...' : 'Submit Nomination'}
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

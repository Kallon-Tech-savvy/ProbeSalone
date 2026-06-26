'use client'

import { useState } from 'react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Button } from '@/components/ui/button'
import { Heading, Text } from '@/components/ui/typography'
import { useAuth } from '@/hooks/useAuth'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function NominatePage() {
  const { user, loading: authLoading } = useAuth()
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    nominee_name: '',
    nominee_age: '',
    nominee_location: '',
    category: '',
    proof_of_impact: '',
    summary: ''
  })

  if (authLoading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  if (!user) {
    router.push('/login')
    return null
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    const { error } = await supabase.from('nominations').insert([
      { ...formData, user_id: user.id }
    ])

    if (error) {
      alert(error.message)
    } else {
      setStep(3)
    }
    setLoading(false)
  }

  return (
    <main className="min-h-screen bg-soft-grey">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 py-20">
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-navy/5">
          {step < 3 && (
            <div className="mb-12">
              <div className="flex gap-4 mb-4">
                {[1, 2].map(i => (
                  <div key={i} className={`h-2 flex-1 rounded-full ${step >= i ? 'bg-salone-green' : 'bg-navy/10'}`}></div>
                ))}
              </div>
              <Heading level={2}>Nominate a Builder</Heading>
              <Text className="text-navy/60">Step {step} of 2</Text>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold mb-2">Nominee Full Name</label>
                <input name="nominee_name" onChange={handleChange} className="w-full p-4 bg-soft-grey rounded-xl border-none focus:ring-2 focus:ring-salone-green" placeholder="e.g. Mariama Sesay" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold mb-2">Age</label>
                  <input name="nominee_age" type="number" onChange={handleChange} className="w-full p-4 bg-soft-grey rounded-xl border-none focus:ring-2 focus:ring-salone-green" />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">Location</label>
                  <input name="nominee_location" onChange={handleChange} className="w-full p-4 bg-soft-grey rounded-xl border-none focus:ring-2 focus:ring-salone-green" placeholder="e.g. Freetown" />
                </div>
              </div>
              <Button onClick={() => setStep(2)} size="lg" className="w-full">Next Step</Button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold mb-2">Category</label>
                <select name="category" onChange={handleChange} className="w-full p-4 bg-soft-grey rounded-xl border-none focus:ring-2 focus:ring-salone-green">
                  <option value="">Select a category</option>
                  <option value="Public Leadership">Public Leadership</option>
                  <option value="Enterprise">Enterprise</option>
                  <option value="Creative Economy">Creative Economy</option>
                  <option value="Technology & Innovation">Technology & Innovation</option>
                  <option value="Community Impact">Community Impact</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Proof of Impact (Link)</label>
                <input name="proof_of_impact" onChange={handleChange} className="w-full p-4 bg-soft-grey rounded-xl border-none focus:ring-2 focus:ring-salone-green" placeholder="Link to project, news, or portfolio" />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Why should they be recognized?</label>
                <textarea name="summary" onChange={handleChange} rows={4} className="w-full p-4 bg-soft-grey rounded-xl border-none focus:ring-2 focus:ring-salone-green" placeholder="Tell us about their work and impact..."></textarea>
              </div>
              <div className="flex gap-4">
                <Button variant="outline" onClick={() => setStep(1)} size="lg" className="flex-1">Back</Button>
                <Button onClick={handleSubmit} disabled={loading} size="lg" className="flex-1" variant="gold">Submit Nomination</Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-salone-green/20 text-salone-green rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">✓</div>
              <Heading level={2} className="mb-4">Nomination Submitted!</Heading>
              <Text className="mb-8">Thank you for recognizing a builder. Our team will review the evidence and reach out if successful.</Text>
              <Button onClick={() => router.push('/')}>Return Home</Button>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </main>
  )
}

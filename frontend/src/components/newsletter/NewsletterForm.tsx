'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Text } from '@/components/ui/typography'

export const NewsletterForm = () => {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })

      if (res.ok) {
        setStatus('success')
        setEmail('')
      } else {
        setStatus('error')
      }
    } catch (err) {
      setStatus('error')
    }
  }

  return (
    <div className="w-full">
      {status === 'success' ? (
        <div className="p-6 bg-salone-green/10 rounded-xl text-salone-green font-bold">
          Welcome to the list! Check your inbox soon.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="flex-1 px-6 py-4 rounded-xl border-2 border-navy/10 focus:outline-none focus:border-salone-green"
          />
          <Button type="submit" size="lg" disabled={status === 'loading'} className="px-10">
            {status === 'loading' ? 'Joining...' : 'Join the Probe List'}
          </Button>
        </form>
      )}
      {status === 'error' && (
        <p className="mt-2 text-red-500 text-sm text-center">Something went wrong. Please try again.</p>
      )}
    </div>
  )
}

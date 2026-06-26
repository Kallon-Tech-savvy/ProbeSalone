'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Heading, Text } from '@/components/ui/typography'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      router.push('/10-under-25/nominate')
    }
  }

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const { error } = await supabase.auth.signUp({ email, password })
    if (error) {
      setError(error.message)
    } else {
      alert('Check your email for confirmation!')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-soft-grey p-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-xl p-8">
        <Heading level={3} className="text-center mb-2">Join Probe Salone</Heading>
        <Text className="text-center mb-8 text-navy/60">Login or create an account to nominate a builder</Text>

        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 rounded-md border border-navy/20 focus:outline-none focus:ring-2 focus:ring-salone-green"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 rounded-md border border-navy/20 focus:outline-none focus:ring-2 focus:ring-salone-green"
              required
            />
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <div className="flex flex-col gap-3 pt-4">
            <Button onClick={handleLogin} disabled={loading} className="w-full">
              Login
            </Button>
            <Button onClick={handleSignUp} disabled={loading} variant="outline" className="w-full">
              Create Account
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}

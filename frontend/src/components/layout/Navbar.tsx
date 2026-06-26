'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/hooks/useAuth'

export const Navbar = () => {
  const { user } = useAuth()

  return (
    <nav className="w-full border-b border-navy/10 bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="font-sora font-extrabold text-2xl tracking-tighter">
          PROBE<span className="text-salone-green">SALONE</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 font-medium text-navy/70">
          <Link href="/10-under-25" className="hover:text-navy transition-colors">10 under 25</Link>
          <Link href="/profiles" className="hover:text-navy transition-colors">Profiles</Link>
          <Link href="/challenges" className="hover:text-navy transition-colors">Challenges</Link>
          <Link href="/resources" className="hover:text-navy transition-colors">Resources</Link>
        </div>

        <div className="flex items-center gap-4">
          {user ? (
            <Link href="/10-under-25/nominate">
              <Button size="sm" variant="gold">Nominate</Button>
            </Link>
          ) : (
            <Link href="/login">
              <Button size="sm">Login</Button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}

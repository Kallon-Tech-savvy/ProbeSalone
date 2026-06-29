'use client'

import React from 'react'
import Link from 'next/link'
import { Button } from '@/components/atoms/Button'

export const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 py-6 px-8 bg-white/80 backdrop-blur-xl border-b border-navy/5">
      <div className="max-w-screen-2xl mx-auto flex justify-between items-center">
        <Link href="/" className="group flex items-center gap-3">
          <div className="w-12 h-12 bg-navy text-white flex items-center justify-center font-black text-2xl rounded-2xl group-hover:bg-salone-green transition-colors">PB</div>
          <span className="font-sora font-black text-3xl tracking-tighter">PROBE</span>
        </Link>
        <div className="hidden md:flex gap-12 text-xs font-black uppercase tracking-[0.2em] text-navy/40">
           <Link href="/10-under-25" className="hover:text-navy transition-colors">10 Under 25</Link>
           <Link href="/profiles" className="hover:text-navy transition-colors">Profiles</Link>
           <Link href="/challenges" className="hover:text-navy transition-colors">Challenges</Link>
        </div>
        <Button size="md" variant="primary">Nominate</Button>
      </div>
    </nav>
  )
}

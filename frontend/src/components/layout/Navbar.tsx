'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Menu, X, ArrowUpRight } from 'lucide-react'

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: '10 under 25', href: '/10-under-25' },
    { name: 'Profiles', href: '/profiles' },
    { name: 'Challenges', href: '/challenges' },
    { name: 'Resources', href: '/resources' },
  ]

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 md:px-8",
      isScrolled ? "py-4 bg-white/80 backdrop-blur-md border-b border-navy/5" : "py-8 bg-transparent"
    )}>
      <div className="max-w-screen-2xl mx-auto flex items-center justify-between">
        <Link href="/" className="group flex items-center gap-2">
          <div className="w-10 h-10 bg-navy text-white flex items-center justify-center font-bold text-xl rounded-lg group-hover:bg-salone-green transition-colors">PB</div>
          <span className="font-sora font-extrabold text-2xl tracking-tighter text-navy">PROBE</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-bold uppercase tracking-widest text-navy/60 hover:text-navy transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-salone-green transition-all group-hover:w-full"></span>
            </Link>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-4">
          <Button variant="outline" className="border-navy/20 hover:border-navy">Login</Button>
          <Button variant="navy" className="gap-2">
            Nominate <ArrowUpRight className="w-4 h-4" />
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden p-2 text-navy"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={cn(
        "fixed inset-0 bg-white z-[60] lg:hidden flex flex-col p-8 transition-transform duration-500",
        mobileMenuOpen ? "translate-x-0" : "translate-x-full"
      )}>
        <div className="flex justify-between items-center mb-16">
          <Link href="/" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2">
            <div className="w-10 h-10 bg-navy text-white flex items-center justify-center font-bold text-xl rounded-lg">PB</div>
            <span className="font-sora font-extrabold text-2xl tracking-tighter text-navy">PROBE</span>
          </Link>
          <button onClick={() => setMobileMenuOpen(false)} className="p-2"><X /></button>
        </div>

        <div className="flex flex-col gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-3xl font-sora font-bold text-navy hover:text-salone-green transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="mt-auto flex flex-col gap-4">
          <Button variant="navy" size="lg" className="w-full">Nominate a Builder</Button>
          <Button variant="outline" size="lg" className="w-full">Login</Button>
        </div>
      </div>
    </nav>
  )
}

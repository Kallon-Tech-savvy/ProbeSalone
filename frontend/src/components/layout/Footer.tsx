import Link from 'next/link'
import { Text } from '@/components/ui/typography'

export const Footer = () => {
  return (
    <footer className="bg-navy text-white py-16">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <Link href="/" className="font-sora font-extrabold text-3xl tracking-tighter block mb-6">
            PROBE<span className="text-salone-green">SALONE</span>
          </Link>
          <Text className="text-white/60 max-w-md">
            Sierra Leone's youth media platform discovering and amplifying the next generation of public leaders, entrepreneurs and creative innovators.
          </Text>
        </div>

        <div>
          <h4 className="font-sora font-bold mb-6">Platform</h4>
          <ul className="space-y-4 text-white/60">
            <li><Link href="/10-under-25" className="hover:text-salone-green">10 under 25</Link></li>
            <li><Link href="/profiles" className="hover:text-salone-green">Profiles</Link></li>
            <li><Link href="/challenges" className="hover:text-salone-green">Challenges</Link></li>
            <li><Link href="/resources" className="hover:text-salone-green">Resources</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-sora font-bold mb-6">Connect</h4>
          <ul className="space-y-4 text-white/60">
            <li><Link href="/partner" className="hover:text-salone-green">Partner With Us</Link></li>
            <li><Link href="/contact" className="hover:text-salone-green">Contact</Link></li>
            <li><Link href="/about" className="hover:text-salone-green">About Us</Link></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-white/10 flex flex-col md:row justify-between items-center gap-4">
        <Text variant="caption" className="text-white/40">© 2024 Probe Salone. All rights reserved.</Text>
        <div className="flex gap-6 text-white/40">
            {/* Social icons would go here */}
            <span>IG</span>
            <span>FB</span>
            <span>TK</span>
            <span>YT</span>
            <span>X</span>
            <span>LI</span>
        </div>
      </div>
    </footer>
  )
}

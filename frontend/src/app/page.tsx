import Link from "next/link"
import { Navbar } from '@/components/layout/Navbar'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ArrowRight, Trophy, Users, Lightbulb, GraduationCap, ChevronRight } from 'lucide-react'
import Image from 'next/image'

export default function Home() {
  return (
    <main className="min-h-screen selection:bg-salone-green selection:text-white">
      <Navbar />

      {/* Hero Section - High Prestige Editorial */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-soft-grey">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-salone-green rounded-full blur-[120px] -mr-48"></div>
          <div className="absolute bottom-1/4 left-0 w-[600px] h-[600px] bg-recognition-gold rounded-full blur-[120px] -ml-48"></div>
        </div>

        <div className="max-w-screen-2xl mx-auto px-4 md:px-8 w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-3 px-4 py-2 bg-navy text-white text-xs font-bold uppercase tracking-[0.2em] rounded-full mb-8">
                <span className="w-2 h-2 rounded-full bg-salone-green animate-pulse"></span>
                Lead. Build. Influence.
              </div>
              <h1 className="text-5xl md:text-8xl font-sora font-extrabold text-navy leading-[0.95] tracking-tighter mb-8">
                Discovering Sierra Leone's <span className="text-salone-green">Next Generation</span>
              </h1>
              <p className="editorial-text text-xl md:text-3xl text-navy/70 max-w-2xl leading-relaxed mb-12">
                The premium storytelling platform amplifying the leaders, entrepreneurs, and innovators shaping our country's future.
              </p>
              <div className="flex flex-col sm:flex-row gap-6">
                <Button variant="gold" size="lg" className="h-16 px-10 rounded-2xl group">
                  Nominate a Builder <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button variant="outline" size="lg" className="h-16 px-10 rounded-2xl border-navy/10">
                  Read the Stories
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="aspect-[4/5] bg-navy rounded-[2.5rem] relative overflow-hidden group">
                 <div className="absolute inset-0 bg-gradient-to-t from-navy to-transparent opacity-60"></div>
                 <div className="absolute bottom-8 left-8 right-8 text-white">
                    <span className="text-xs font-bold uppercase tracking-widest text-salone-green mb-2 block">Featured Profile</span>
                    <h3 className="text-3xl font-sora font-bold mb-4">The Architect of Digital Freetown</h3>
                    <Button variant="link" className="text-white p-0 h-auto font-bold group-hover:translate-x-2 transition-transform">
                      Read more <ChevronRight className="ml-1 w-4 h-4" />
                    </Button>
                 </div>
                 {/* Visual Placeholder for high-end photography */}
                 <div className="absolute inset-0 -z-10 bg-navy/5 flex items-center justify-center italic text-white/10 font-georgia text-2xl">Premium Portrait Photography</div>
              </div>

              {/* Floating Stat Card */}
              <div className="absolute -bottom-6 -left-6 md:-left-12 bg-white p-6 rounded-2xl shadow-2xl border border-navy/5 max-w-[240px]">
                <div className="text-4xl font-sora font-bold text-navy mb-1">100+</div>
                <div className="text-xs font-bold uppercase tracking-widest text-navy/40">Verified Leaders Recognized</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recognition Framework - Minimal & Professional */}
      <section className="py-32 bg-white">
        <div className="max-w-screen-2xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-24">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-salone-green mb-4 block">Our Impact</span>
              <h2 className="text-4xl md:text-6xl font-sora font-bold text-navy leading-tight">
                We recognize the builders of Sierra Leone's future.
              </h2>
            </div>
            <p className="editorial-text text-xl text-navy/50 max-w-sm italic">
              "Building investor confidence through verified storytelling and data-informed recognition."
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { icon: Trophy, title: 'Recognition', desc: 'Prestige awards including 10 under 25 and the Youth Council.' },
              { icon: Users, title: 'Storytelling', desc: 'Documentary-style profiles and deep-dive editorial essays.' },
              { icon: Lightbulb, title: 'Challenges', desc: 'Hackathons and pitch calls connecting talent with capital.' },
              { icon: GraduationCap, title: 'Resources', desc: 'Expert guides and opportunities for emerging market leaders.' },
            ].map((feature, i) => (
              <div key={i} className="group cursor-default">
                <div className="w-16 h-16 bg-soft-grey rounded-2xl flex items-center justify-center mb-8 group-hover:bg-navy group-hover:text-white transition-all duration-500 transform group-hover:-translate-y-2">
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-sora font-bold text-navy mb-4">{feature.title}</h3>
                <p className="text-navy/60 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10 Under 25 - The Prestige Page Teaser */}
      <section className="py-32 bg-navy text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-salone-green/5 skew-x-12 transform translate-x-1/2"></div>

        <div className="max-w-screen-2xl mx-auto px-4 md:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
            <div className="lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-recognition-gold mb-6 block">Annual Recognition</span>
              <h2 className="text-5xl md:text-7xl font-sora font-bold mb-8 leading-[0.9]">ProBe 10 under 25</h2>
              <p className="text-lg text-white/60 leading-relaxed mb-12">
                The search for the next generation of Sierra Leonean trailblazers. We look beyond the hype, seeking measurable impact and true character in those under 25.
              </p>

              <div className="space-y-6 mb-12">
                {['Public Leadership', 'Enterprise', 'Creative Economy', 'Technology', 'Community Impact'].map((cat) => (
                  <div key={cat} className="flex items-center justify-between py-4 border-b border-white/10 group cursor-pointer hover:border-salone-green transition-colors">
                    <span className="text-xl font-sora font-medium group-hover:translate-x-2 transition-transform">{cat}</span>
                    <ArrowRight className="w-5 h-5 text-white/20 group-hover:text-salone-green transition-colors" />
                  </div>
                ))}
              </div>

              <Button variant="gold" size="lg" className="w-full sm:w-auto h-16 px-12 rounded-2xl">Nominate for 2024</Button>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { label: '01', title: 'Evidence of Work', desc: 'No empty promises. We verify the tangible results of every builder.' },
                { label: '02', title: 'Measurable Impact', desc: 'Data-informed recognition focusing on actual scale and reach.' },
                { label: '03', title: 'Originality', desc: 'Seeking innovators who bring fresh perspectives to old challenges.' },
                { label: '04', title: 'Future Promise', desc: 'Identifying those with the potential to lead Sierra Leone into 2030.' },
              ].map((card, i) => (
                <Card key={i} className="bg-white/5 border-white/10 hover:bg-white/10 transition-all duration-500">
                  <CardContent className="p-8">
                    <span className="text-3xl font-sora font-bold text-salone-green mb-4 block opacity-50">{card.label}</span>
                    <h4 className="text-2xl font-sora font-bold mb-4">{card.title}</h4>
                    <p className="text-white/40">{card.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* High-End Newsletter */}
      <section className="py-40 bg-soft-grey">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-navy/40 mb-6 block">Stay Informed</span>
          <h2 className="text-4xl md:text-6xl font-sora font-bold text-navy mb-8">Follow the Future.</h2>
          <p className="editorial-text text-xl md:text-2xl text-navy/60 mb-12 max-w-2xl mx-auto">
            Get premium storytelling, nomination alerts, and leadership insights delivered to your inbox weekly.
          </p>
          <div className="relative max-w-xl mx-auto group">
            <input
              type="email"
              placeholder="Your email address"
              className="w-full h-20 px-8 rounded-2xl bg-white border border-navy/10 text-lg focus:outline-none focus:ring-4 focus:ring-salone-green/10 transition-all shadow-sm group-hover:shadow-md"
            />
            <Button className="absolute right-2 top-2 bottom-2 bg-navy text-white hover:bg-salone-green rounded-xl px-8 transition-colors">
              Join the List
            </Button>
          </div>
        </div>
      </section>

      {/* Professional Footer */}
      <footer className="bg-white border-t border-navy/5 py-24">
        <div className="max-w-screen-2xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-12 gap-16">
          <div className="md:col-span-5">
            <Link href="/" className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 bg-navy text-white flex items-center justify-center font-bold text-xl rounded-lg">PB</div>
              <span className="font-sora font-extrabold text-2xl tracking-tighter text-navy">PROBE</span>
            </Link>
            <p className="text-navy/60 max-w-sm mb-12">
              Sierra Leone's youth media platform discovering and amplifying the next generation shaping our nation.
            </p>
            <div className="flex gap-8">
              {['IG', 'FB', 'TK', 'YT', 'X', 'LI'].map((social) => (
                <a key={social} href="#" className="text-xs font-bold text-navy/40 hover:text-salone-green tracking-widest transition-colors">{social}</a>
              ))}
            </div>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-sm font-bold uppercase tracking-[0.2em] mb-8 text-navy">Explore</h4>
            <ul className="space-y-4 font-bold text-navy/50">
              <li><Link href="/10-under-25" className="hover:text-navy">10 under 25</Link></li>
              <li><Link href="/profiles" className="hover:text-navy">Profiles</Link></li>
              <li><Link href="/challenges" className="hover:text-navy">Challenges</Link></li>
              <li><Link href="/resources" className="hover:text-navy">Resources</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-sm font-bold uppercase tracking-[0.2em] mb-8 text-navy">Company</h4>
            <ul className="space-y-4 font-bold text-navy/50">
              <li><Link href="/about" className="hover:text-navy">About Us</Link></li>
              <li><Link href="/partner" className="hover:text-navy">Partner</Link></li>
              <li><Link href="/contact" className="hover:text-navy">Contact</Link></li>
              <li><Link href="/studio" className="hover:text-navy">Studio</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3">
             <h4 className="text-sm font-bold uppercase tracking-[0.2em] mb-8 text-navy">Contact</h4>
             <p className="text-navy/50 mb-4">Editorial & Partnerships</p>
             <p className="text-lg font-bold text-navy">hello@probesalone.com</p>
          </div>
        </div>

        <div className="max-w-screen-2xl mx-auto px-4 md:px-8 mt-24 pt-8 border-t border-navy/5 flex justify-between items-center text-xs font-bold uppercase tracking-widest text-navy/30">
          <p>© 2024 PROBE SALONE</p>
          <div className="flex gap-8">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </footer>
    </main>
  )
}

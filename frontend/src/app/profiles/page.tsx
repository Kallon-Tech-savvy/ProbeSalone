import { Navbar } from '@/components/organisms/Navbar'
import { Button } from '@/components/atoms/Button'
import { ArrowUpRight, Filter } from 'lucide-react'
import Link from 'next/link'

export default function ProfilesPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* Editorial Header */}
      <header className="pt-40 pb-20 bg-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
           <div className="grid grid-cols-6 h-full w-full">
              {[...Array(24)].map((_, i) => (
                <div key={i} className="border border-white flex items-center justify-center font-sora font-black text-4xl">PB</div>
              ))}
           </div>
        </div>

        <div className="max-w-screen-2xl mx-auto px-4 md:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12">
            <div className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-recognition-gold mb-6 block">The Directory</span>
              <h1 className="text-6xl md:text-8xl font-sora font-bold tracking-tighter mb-8">The Builders.</h1>
              <p className="editorial-text text-2xl md:text-3xl text-white/60 leading-relaxed max-w-2xl">
                A verified index of Sierra Leone&apos;s most impactful young leaders, innovators, and creative founders.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 pb-2">
               <Button variant="outline" className="border-white/20 text-white hover:bg-white hover:text-navy rounded-xl h-14 px-8 font-bold">
                 All Categories
               </Button>
               <Button variant="outline" className="border-white/20 text-white hover:bg-white hover:text-navy rounded-xl h-14 w-14 p-0">
                 <Filter className="w-5 h-5" />
               </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Profile Grid - High End Cards */}
      <section className="py-24 bg-white">
        <div className="max-w-screen-2xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="group cursor-pointer">
                <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden bg-soft-grey mb-8 shadow-sm transition-all duration-500 group-hover:shadow-2xl group-hover:-translate-y-2">
                   <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                   {/* Placeholder for High-End Portrait */}
                   <div className="absolute inset-0 flex items-center justify-center italic text-navy/10 font-georgia text-xl">Premium Editorial Portrait</div>
                   <div className="absolute top-6 left-6">
                      <span className="px-4 py-2 bg-white text-navy text-[10px] font-black uppercase tracking-widest rounded-full shadow-xl">
                        {i % 2 === 0 ? '10 Under 25' : 'Youth Council'}
                      </span>
                   </div>
                   <div className="absolute bottom-8 left-8 right-8 text-white translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                      <p className="text-sm font-bold uppercase tracking-widest text-salone-green mb-2">Technology & Innovation</p>
                      <h3 className="text-3xl font-sora font-bold mb-4">Mariama Koroma</h3>
                      <Button variant="gold" className="w-full rounded-xl font-bold">Read Full Story</Button>
                   </div>
                </div>

                <div className="flex justify-between items-start">
                   <div>
                      <h4 className="text-2xl font-sora font-bold text-navy group-hover:text-salone-green transition-colors">Mariama Koroma</h4>
                      <p className="text-navy/40 font-bold uppercase tracking-widest text-[10px] mt-1">Founder, TechSalone • Freetown</p>
                   </div>
                   <div className="w-10 h-10 rounded-full border border-navy/10 flex items-center justify-center group-hover:bg-navy group-hover:text-white transition-all">
                      <ArrowUpRight className="w-5 h-5" />
                   </div>
                </div>
                <p className="editorial-text text-lg text-navy/60 mt-6 line-clamp-2 italic">
                  &ldquo;Scaling digital literacy for over 5,000 young girls across the Mano River Union.&rdquo;
                </p>
              </div>
            ))}
          </div>

          <div className="mt-24 text-center">
             <Button variant="outline" size="lg" className="h-16 px-12 rounded-2xl border-navy/10 text-navy font-bold hover:bg-navy hover:text-white transition-all">
               Load More Profiles
             </Button>
          </div>
        </div>
      </section>

      {/* Newsletter Footer Teaser */}
      <section className="py-24 bg-soft-grey border-t border-navy/5">
        <div className="max-w-screen-2xl mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-12">
           <div className="text-center md:text-left">
              <h2 className="text-3xl md:text-5xl font-sora font-bold text-navy mb-4 tracking-tighter">Follow the Builders.</h2>
              <p className="editorial-text text-xl text-navy/60">Get monthly updates on Sierra Leone&apos;s rising stars.</p>
           </div>
           <div className="w-full max-w-md relative">
              <input type="email" placeholder="Your email address" className="w-full h-16 px-6 rounded-2xl bg-white border border-navy/10 focus:outline-none focus:ring-4 focus:ring-salone-green/10 shadow-sm" />
              <Button className="absolute right-2 top-2 bottom-2 bg-navy text-white rounded-xl px-6">Join</Button>
           </div>
        </div>
      </section>

      {/* Minimal Footer Footer */}
      <footer className="py-12 bg-white border-t border-navy/5">
         <div className="max-w-screen-2xl mx-auto px-4 md:px-8 flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-navy/30">
            <p>© 2024 PROBE SALONE</p>
            <div className="flex gap-8">
               <Link href="/">Home</Link>
               <Link href="/profiles">Directory</Link>
               <Link href="/10-under-25/nominate">Nominate</Link>
            </div>
         </div>
      </footer>
    </main>
  )
}

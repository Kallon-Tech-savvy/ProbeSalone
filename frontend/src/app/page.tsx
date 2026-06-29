import { Navbar } from '@/components/organisms/Navbar'
import { Button } from '@/components/atoms/Button'
import { OptimizedImage } from '@/components/atoms/OptimizedImage'

export default function Home() {
  return (
    <main className="min-h-screen pt-32">
      <Navbar />

      {/* Hero Section: SSG Friendly */}
      <section className="px-8 max-w-screen-2xl mx-auto py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-7">
             <div className="inline-flex items-center gap-3 px-4 py-2 bg-navy text-white text-[10px] font-black uppercase tracking-[0.3em] rounded-full mb-12">
               <span className="w-2 h-2 rounded-full bg-salone-green animate-pulse"></span>
               Lead. Build. Influence.
             </div>
             <h1 className="text-hero mb-12">
               Discovering the <span className="text-salone-green">Next Generation</span> of Leaders.
             </h1>
             <p className="editorial-serif text-editorial text-navy/60 max-w-2xl mb-16">
               Probe Salone is the premium storytelling platform amplifying the innovators shaping Sierra Leone’s future.
             </p>
             <div className="flex gap-8">
               <Button size="xl" variant="gold">Nominate a Builder</Button>
               <Button size="xl" variant="outline">The Directory</Button>
             </div>
          </div>
          <div className="lg:col-span-5">
             <OptimizedImage
               src="/hero-placeholder.jpg"
               alt="Hero Portrait"
               width={800}
               height={1000}
               aspectRatio="portrait"
               priority
               className="rounded-3xl shadow-2xl"
             />
          </div>
        </div>
      </section>

      {/* Featured Section: High-End Magazine Layout */}
      <section className="bg-navy py-32 px-8 text-white mt-24">
         <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row justify-between items-end gap-12">
            <div className="max-w-2xl">
               <span className="text-[10px] font-black uppercase tracking-[0.4em] text-recognition-gold mb-6 block">Premium Recognition</span>
               <h2 className="text-display leading-[0.9]">We recognize the builders of the future.</h2>
            </div>
            <div className="flex gap-16 pb-4">
               <div>
                  <div className="text-5xl font-black mb-2">100+</div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-white/40">Verified Profiles</div>
               </div>
               <div>
                  <div className="text-5xl font-black mb-2">24M</div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-white/40">Reach & Impact</div>
               </div>
            </div>
         </div>
      </section>
    </main>
  )
}

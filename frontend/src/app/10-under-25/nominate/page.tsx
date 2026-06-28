import { Navbar } from '@/components/layout/Navbar'
import { NominationForm } from '@/components/forms/NominationForm'

export default function NominatePage() {
  return (
    <main className="min-h-screen bg-soft-grey pt-32 pb-20">
      <Navbar />
      <div className="max-w-screen-2xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-salone-green mb-4 block">Call for Nominations</span>
          <h1 className="text-5xl md:text-7xl font-sora font-bold text-navy mb-6 tracking-tighter">Recognize a Builder.</h1>
          <p className="editorial-text text-xl md:text-2xl text-navy/60 max-w-2xl mx-auto leading-relaxed">
            Help us discover the young Sierra Leoneans under 25 who are shaping the future of our nation through leadership and innovation.
          </p>
        </div>

        <NominationForm />
      </div>
    </main>
  )
}

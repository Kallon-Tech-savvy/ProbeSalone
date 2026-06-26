import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Heading, Text } from '@/components/ui/typography'
import { Button } from '@/components/ui/button'

export default function ProfilesPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <header className="bg-navy text-white py-24">
        <div className="max-w-7xl mx-auto px-4">
          <Heading level={1} className="mb-6">The Builders</Heading>
          <Text className="text-white/60 max-w-2xl">
            Meet the emerging leaders, founders, and creative innovators shaping Sierra Leone's future. Verified recognition based on impact and character.
          </Text>
        </div>
      </header>

      <section className="py-20 bg-soft-grey">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Mock Profile Card */}
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-navy/5">
                <div className="aspect-[4/5] bg-navy/10 relative">
                   {/* Image placeholder */}
                   <div className="absolute inset-0 flex items-center justify-center text-navy/20 font-sora font-bold text-lg italic">Premium Photography</div>
                   <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-recognition-gold text-navy text-xs font-bold uppercase tracking-wider rounded">10 Under 25</span>
                   </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-sora font-bold">Builder Name</h3>
                    <span className="text-sm font-medium text-navy/40">24 yrs</span>
                  </div>
                  <Text variant="caption" className="text-salone-green mb-4">Technology & Innovation</Text>
                  <p className="text-navy/60 text-sm mb-6 line-clamp-2 italic font-georgia">
                    "Building the first decentralized logistics network for Freetown's agricultural sector."
                  </p>
                  <Button variant="outline" className="w-full text-sm">Read Story</Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}

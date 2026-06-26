import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Button } from '@/components/ui/button'
import { Heading, Text } from '@/components/ui/typography'
import { ArrowRight, Trophy, Users, Lightbulb, GraduationCap } from 'lucide-react'
import { NewsletterForm } from '@/components/newsletter/NewsletterForm'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-salone-green/10 text-salone-green font-bold text-sm uppercase tracking-widest">
              Lead. Build. Influence.
            </div>
            <Heading level={1} className="mb-6">
              Sierra Leone's Next Generation of <span className="text-salone-green">Public Leaders</span>
            </Heading>
            <Text className="mb-8 text-navy/70 max-w-xl">
              Probe Salone is a youth media platform discovering and amplifying Sierra Leone's next generation of public leaders, entrepreneurs and creative innovators.
            </Text>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" variant="gold">Nominate a Builder</Button>
              <Button size="lg" variant="outline">Read the Stories</Button>
            </div>
          </div>
          <div className="relative">
             <div className="aspect-square bg-soft-grey rounded-2xl flex items-center justify-center p-12">
                {/* Logo Placeholder */}
                <div className="text-9xl font-sora font-extrabold text-navy/10">PB</div>
             </div>
             {/* Abstract accents */}
             <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-recognition-gold/20 rounded-full blur-3xl"></div>
             <div className="absolute -top-6 -right-6 w-32 h-32 bg-salone-green/20 rounded-full blur-3xl"></div>
          </div>
        </div>
      </section>

      {/* What do we do? */}
      <section className="bg-navy text-white py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-16">
            <Heading level={2} className="mb-4">What do we do?</Heading>
            <Text className="text-white/60 max-w-2xl">
              We recognize the young people building Sierra Leone's future through premium storytelling, verified recognition, challenges, and resources.
            </Text>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Trophy, title: 'Recognition', desc: '10 under 25, Youth Council, our 7 Nation Builders' },
              { icon: Users, title: 'Stories', desc: 'Profiles, interviews, documentaries and essays' },
              { icon: Lightbulb, title: 'Challenges', desc: 'Hackathons, pitch calls, creative challenges' },
              { icon: GraduationCap, title: 'Resources', desc: 'Guides, Opportunities, Leadership tools' },
            ].map((card, i) => (
              <div key={i} className="p-8 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group">
                <card.icon className="w-10 h-10 mb-6 text-salone-green group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-sora font-bold mb-3">{card.title}</h3>
                <p className="text-white/60">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10 Under 25 Teaser */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 bg-soft-grey rounded-3xl p-12 md:p-20 relative overflow-hidden">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Heading level={2} className="mb-6">ProBe 10 under 25</Heading>
              <Text className="mb-8">
                We are looking for young Sierra Leoneans under 25 with proof of leadership, creativity, innovation, enterprise or community impact.
              </Text>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                {['Public Leadership', 'Enterprise', 'Creative Economy', 'Technology & Innovation', 'Community Impact'].map(cat => (
                  <li key={cat} className="flex items-center gap-2 font-bold text-navy">
                    <ArrowRight className="w-4 h-4 text-salone-green" />
                    {cat}
                  </li>
                ))}
              </ul>
              <Button variant="gold" size="lg">Nominate Now</Button>
            </div>
            <div className="space-y-6">
                <Heading level={3}>No Empty Hype.</Heading>
                <div className="grid grid-cols-2 gap-4">
                  {['Evidence of work', 'Measurable Impact', 'Originality', 'Character', 'Leadership Potential', 'Future Promise'].map(check => (
                    <div key={check} className="flex items-center gap-2 p-3 bg-white rounded-lg shadow-sm font-medium">
                       <div className="w-2 h-2 rounded-full bg-recognition-gold"></div>
                       {check}
                    </div>
                  ))}
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <Heading level={2} className="mb-6">Follow the Future</Heading>
          <Text className="mb-10 text-navy/60">
            Get Probe stories, nominations, youth opportunities, and leadership notes delivered to your inbox.
          </Text>
          <NewsletterForm />
        </div>
      </section>

      <Footer />
    </main>
  )
}

import { Navbar } from '@/components/layout/Navbar'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import Link from 'next/link'

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-soft-grey flex flex-col pt-32">
      <Navbar />
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-12">
             <div className="w-16 h-16 bg-navy text-white flex items-center justify-center font-bold text-3xl rounded-2xl mx-auto mb-6">PB</div>
             <h1 className="text-4xl font-sora font-bold text-navy mb-2 tracking-tighter">Welcome Back.</h1>
             <p className="editorial-text text-lg text-navy/60">Access the Probe Salone nomination portal.</p>
          </div>

          <Card className="border-none shadow-2xl rounded-[2rem] overflow-hidden">
            <CardContent className="p-8 md:p-12 space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-navy/40">Email Address</label>
                <input type="email" placeholder="name@example.com" className="w-full h-14 px-6 rounded-xl bg-soft-grey border-none focus:ring-4 focus:ring-salone-green/10 transition-all font-medium" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-navy/40">Password</label>
                <input type="password" placeholder="••••••••" className="w-full h-14 px-6 rounded-xl bg-soft-grey border-none focus:ring-4 focus:ring-salone-green/10 transition-all font-medium" />
              </div>
              <Button variant="navy" className="w-full h-14 rounded-xl text-lg font-bold">Login</Button>

              <div className="relative py-4">
                 <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-navy/5"></div></div>
                 <div className="relative flex justify-center text-xs font-bold uppercase tracking-widest bg-white px-4 text-navy/20">or</div>
              </div>

              <Button variant="outline" className="w-full h-14 rounded-xl font-bold border-navy/10">
                Create an Account
              </Button>
            </CardContent>
          </Card>

          <p className="mt-8 text-center text-xs font-bold uppercase tracking-widest text-navy/30">
            <Link href="/" className="hover:text-navy transition-colors">Return to Home</Link>
          </p>
        </div>
      </div>
    </main>
  )
}

import { Button } from '@/components/ui/button'
import Link from 'next/link'

export function Hero() {
  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900 text-center px-4">
      <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-600">
        Discover Unique Digital Assets
      </h1>
      <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
        The premier marketplace for buying and selling high-quality digital goods. 
        Start your journey today.
      </p>
      <div className="flex gap-4 justify-center">
        <Link href="/auth/signup">
          <Button size="lg" className="h-12 px-8 text-lg">
            Get Started
          </Button>
        </Link>
        <Link href="#browse">
          <Button size="lg" variant="outline" className="h-12 px-8 text-lg">
            Browse Items
          </Button>
        </Link>
      </div>
    </section>
  )
}

import Navbar from '@/components/Navbar'
import Sidebar from '@/components/docs/Sidebar'
import Link from 'next/link'

const tutorials = [
  {
    title: 'Build a Realtime Dashboard',
    description: 'Subscribe to slotStream, render price history, and show MEV risk badges.',
    href: '/docs/tutorials/getting-started#dashboard',
  },
  {
    title: 'Reserve AOT Slots Programmatically',
    description: 'Use the SDK and Zustand stores to simulate a scheduling workflow.',
    href: '/docs/tutorials/getting-started#aot',
  },
  {
    title: 'Integrate MEV Shield',
    description: 'Attach commitments to your flow and verify validator attestations.',
    href: '/docs/tutorials/getting-started#mev',
  },
]

export default function Tutorials() {
  return (
    <div className="min-h-screen bg-obsidian">
      <Navbar />

      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid lg:grid-cols-4 gap-8">
            <div className="lg:col-span-1">
              <Sidebar />
            </div>

            <div className="lg:col-span-3">
              <div className="glass rounded-xl p-8 space-y-6">
                <header>
                  <p className="text-sm uppercase tracking-wide text-neon-purple">Tutorials</p>
                  <h1 className="text-4xl font-bold text-white">Hands-on Guides</h1>
                  <p className="text-gray-300 mt-3">
                    Follow these walkthroughs to go from zero to a fully instrumented Raiku integration.
                  </p>
                </header>

                <div className="grid md:grid-cols-2 gap-4">
                  {tutorials.map((tutorial) => (
                    <Link
                      key={tutorial.title}
                      href={tutorial.href}
                      className="bg-dark-charcoal rounded-lg border border-gray-700 p-4 hover:border-neon-purple/70 transition-colors block"
                    >
                      <h3 className="text-white font-semibold mb-2">{tutorial.title}</h3>
                      <p className="text-gray-300 text-sm">{tutorial.description}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}


import Navbar from '@/components/Navbar'
import Sidebar from '@/components/docs/Sidebar'
import CodeBlock from '@/components/docs/CodeBlock'

const endpoints = [
  { method: 'GET', path: '/api/v1/slots/available', description: 'List upcoming slots with pricing metadata' },
  { method: 'POST', path: '/api/v1/auctions/jit', description: 'Submit a sealed bid for the next slot' },
  { method: 'POST', path: '/api/v1/auctions/aot', description: 'Reserve a specific future slot' },
  { method: 'GET', path: '/api/v1/reservations/:id', description: 'Fetch reservation status + receipt' },
]

export default function APIReference() {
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
                  <p className="text-sm uppercase tracking-wide text-neon-purple">Integration</p>
                  <h1 className="text-4xl font-bold text-white">API Reference</h1>
                  <p className="text-gray-300 mt-3">
                    REST + WebSocket APIs share the same authentication model. Send an <code className="font-mono">x-raiku-key</code> header
                    (or use the SDK which handles it automatically).
                  </p>
                </header>

                <section>
                  <div className="overflow-x-auto rounded-lg border border-gray-800">
                    <table className="min-w-full text-left text-sm text-gray-300">
                      <thead className="bg-dark-charcoal text-gray-400 uppercase text-xs">
                        <tr>
                          <th className="px-4 py-3">Method</th>
                          <th className="px-4 py-3">Path</th>
                          <th className="px-4 py-3">Description</th>
                        </tr>
                      </thead>
                      <tbody>
                        {endpoints.map((endpoint) => (
                          <tr key={endpoint.path} className="border-t border-gray-800">
                            <td className="px-4 py-3 font-mono text-white">{endpoint.method}</td>
                            <td className="px-4 py-3 font-mono text-neon-cyan">{endpoint.path}</td>
                            <td className="px-4 py-3">{endpoint.description}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                <section className="space-y-3">
                  <h2 className="text-2xl font-bold text-white">Example</h2>
                  <CodeBlock
                    filename="api.ts"
                    code={`const res = await fetch('https://api.raiku.dev/api/v1/slots/available?limit=5', {
  headers: {
    'x-raiku-key': process.env.RAIKU_KEY!,
  },
})

const slots = await res.json()`}
                  />
                </section>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}


import Navbar from '@/components/Navbar'
import Sidebar from '@/components/docs/Sidebar'
import CodeBlock from '@/components/docs/CodeBlock'

export default function WalletSafety() {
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
                  <p className="text-sm uppercase tracking-wide text-neon-purple">Security</p>
                  <h1 className="text-4xl font-bold text-white">Wallet Safety</h1>
                  <p className="text-gray-300 mt-3">
                    Wallet interactions are the highest-risk surface in any trading terminal. Raiku ships with validation
                    layers, human-readable previews, and safe defaults so users never sign blind transactions.
                  </p>
                </header>

                <section className="space-y-3">
                  <h2 className="text-2xl font-bold text-white">Safety Features</h2>
                  <ul className="list-disc list-inside text-gray-300 space-y-2">
                    <li>Transaction preview modal with slot, fee, and MEV policy summary.</li>
                    <li>Risk classification badges (low/medium/high) with links to documentation.</li>
                    <li>Automatic disconnect if RPC integrity drops or slot drift is detected.</li>
                    <li>Audit log entry for every signature request and result.</li>
                  </ul>
                </section>

                <section className="space-y-3">
                  <h2 className="text-2xl font-bold text-white">Preview Example</h2>
                  <CodeBlock
                    filename="transactionPreview.ts"
                    code={`import TransactionPreview from '@/components/TransactionPreview'

<TransactionPreview
  onConfirm={handleConfirm}
  onCancel={handleCancel}
/>
`}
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


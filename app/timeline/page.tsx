import Navbar from '@/components/Navbar'
import SlotTimeline from '@/components/SlotTimeline'

export default function Timeline() {
  return (
    <div className="min-h-screen bg-obsidian">
      <Navbar />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl font-bold text-white mb-8">Slot Timeline</h1>
          <SlotTimeline />
        </div>
      </main>
    </div>
  )
}


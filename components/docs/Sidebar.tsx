'use client'

import { memo, useState, useMemo } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronDown, ChevronRight, Search } from 'lucide-react'

interface NavSection {
  title: string
  items: Array<{
    title: string
    href: string
  }>
}

const navSections: NavSection[] = [
  {
    title: 'Introduction',
    items: [
      { title: 'Overview', href: '/docs' },
      { title: 'Background', href: '/docs/overview/background' },
      { title: 'Vision', href: '/docs/overview/vision' },
    ],
  },
  {
    title: 'Concepts',
    items: [
      { title: 'Core Concepts', href: '/docs/concepts' },
      { title: 'JIT Transactions', href: '/docs/concepts/jit-transactions' },
      { title: 'AOT Transactions', href: '/docs/concepts/aot-transactions' },
      { title: 'Slot Marketplace', href: '/docs/concepts/slot-marketplace' },
      { title: 'MEV Protection', href: '/docs/concepts/mev-protection' },
      { title: 'Global Accounts', href: '/docs/concepts/global-accounts' },
    ],
  },
  {
    title: 'Architecture',
    items: [
      { title: 'Overview', href: '/docs/architecture' },
      { title: 'Real-time', href: '/docs/architecture/realtime' },
      { title: 'Auctions', href: '/docs/architecture/auctions' },
      { title: 'siQoS', href: '/docs/architecture/siqos' },
    ],
  },
  {
    title: 'Security',
    items: [
      { title: 'Overview', href: '/docs/security' },
      { title: 'Threat Model', href: '/docs/security/threat-model' },
      { title: 'Wallet Safety', href: '/docs/security/wallet-safety' },
      { title: 'RPC Integrity', href: '/docs/security/rpc-integrity' },
    ],
  },
  {
    title: 'Integration',
    items: [
      { title: 'Overview', href: '/docs/integration' },
      { title: 'With Solana', href: '/docs/integration/with-solana' },
      { title: 'API Reference', href: '/docs/integration/api-reference' },
    ],
  },
  {
    title: 'Tutorials',
    items: [
      { title: 'Getting Started', href: '/docs/tutorials/getting-started' },
      { title: 'Tutorials', href: '/docs/tutorials' },
    ],
  },
]

function Sidebar() {
  const pathname = usePathname()
  const [searchTerm, setSearchTerm] = useState('')
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(navSections.map(s => s.title))
  )

  const toggleSection = (title: string) => {
    setExpandedSections((prev) => {
      const next = new Set(prev)
      if (next.has(title)) {
        next.delete(title)
      } else {
        next.add(title)
      }
      return next
    })
  }

  const filteredSections = useMemo(() => {
    if (!searchTerm) return navSections

    return navSections.map(section => ({
      ...section,
      items: section.items.filter(item =>
        item.title.toLowerCase().includes(searchTerm.toLowerCase())
      )
    })).filter(section => section.items.length > 0)
  }, [searchTerm])

  return (
    <div className="glass rounded-xl p-6 sticky top-24">
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
        <input
          type="text"
          placeholder="Search docs..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-dark-charcoal border border-gray-700 rounded-lg pl-10 pr-4 py-2 text-sm text-white focus:border-neon-purple focus:outline-none placeholder-gray-500"
        />
      </div>

      <nav className="space-y-4">
        {filteredSections.map((section) => {
          const isExpanded = searchTerm ? true : expandedSections.has(section.title)
          const Icon = isExpanded ? ChevronDown : ChevronRight

          return (
            <div key={section.title}>
              <button
                onClick={() => toggleSection(section.title)}
                className="flex items-center space-x-2 w-full text-left text-neon-purple font-semibold mb-2 hover:text-neon-cyan transition-colors"
              >
                <Icon className="w-4 h-4" />
                <span>{section.title}</span>
              </button>

              {isExpanded && (
                <ul className="space-y-1 ml-6">
                  {section.items.map((item) => {
                    const isActive = pathname === item.href
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className={`block py-1 px-2 rounded transition-colors ${isActive
                              ? 'text-white bg-neon-purple/20 border-l-2 border-neon-purple'
                              : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
                            }`}
                        >
                          {item.title}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>
          )
        })}

        {filteredSections.length === 0 && (
          <div className="text-center text-gray-500 py-4 text-sm">
            No results found
          </div>
        )}
      </nav>
    </div>
  )
}

export default memo(Sidebar)


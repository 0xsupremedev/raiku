import Navbar from '@/components/Navbar'
import Sidebar from '@/components/docs/Sidebar'
import { readFile } from 'fs/promises'
import path from 'path'

export default async function ThreatModel() {
  // In a real app, you'd read the markdown file
  // For now, we'll render the content directly
  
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
              <div className="glass rounded-xl p-8">
                <h1 className="text-4xl font-bold text-white mb-4">
                  Security Threat Model
                </h1>
                <p className="text-gray-300 text-lg mb-8">
                  This document outlines the security threats and mitigations for the Raiku 
                  Blockspace Stock Market platform. It covers attack vectors specific to auction 
                  systems, slot marketplaces, and blockchain transaction handling.
                </p>
                
                <div className="prose prose-invert max-w-none">
                  <h2 className="text-2xl font-bold text-white mt-8 mb-4">Threat Categories</h2>
                  
                  <div className="space-y-6">
                    <div className="bg-dark-charcoal rounded-lg p-6">
                      <h3 className="text-xl font-bold text-white mb-3">1. JIT Transaction Abuse</h3>
                      <p className="text-gray-300 mb-2"><strong>Threat:</strong> Sealed-bid manipulation in Just-in-Time auctions</p>
                      <p className="text-gray-300 mb-3"><strong>Mitigations:</strong></p>
                      <ul className="list-disc list-inside space-y-1 text-gray-300">
                        <li>Sealed-bid encryption until auction close</li>
                        <li>Time-locked bid commitments</li>
                        <li>Minimum price validation against current priority fees</li>
                        <li>Rate limiting on bid submissions</li>
                      </ul>
                    </div>
                    
                    <div className="bg-dark-charcoal rounded-lg p-6">
                      <h3 className="text-xl font-bold text-white mb-3">2. AOT Auction Manipulation</h3>
                      <p className="text-gray-300 mb-2"><strong>Threat:</strong> English-style auction manipulation for Ahead-of-Time slots</p>
                      <p className="text-gray-300 mb-3"><strong>Mitigations:</strong></p>
                      <ul className="list-disc list-inside space-y-1 text-gray-300">
                        <li>Transparent bid history with timestamps</li>
                        <li>Minimum bid increment requirements</li>
                        <li>Anti-sniping extensions (auction extends if bid in final seconds)</li>
                        <li>Slot reservation limits per address</li>
                      </ul>
                    </div>
                    
                    <div className="bg-dark-charcoal rounded-lg p-6">
                      <h3 className="text-xl font-bold text-white mb-3">3. Wallet Signature Safety</h3>
                      <p className="text-gray-300 mb-2"><strong>Threat:</strong> Unauthorized or blind transaction signing</p>
                      <p className="text-gray-300 mb-3"><strong>Mitigations:</strong></p>
                      <ul className="list-disc list-inside space-y-1 text-gray-300">
                        <li>Human-readable transaction previews</li>
                        <li>Clear fee breakdown display</li>
                        <li>Slot number and timing verification</li>
                        <li>Transaction hash display before signing</li>
                      </ul>
                    </div>
                    
                    <div className="bg-dark-charcoal rounded-lg p-6">
                      <h3 className="text-xl font-bold text-white mb-3">4. RPC Desync and Replay Attacks</h3>
                      <p className="text-gray-300 mb-2"><strong>Threat:</strong> Attacks on RPC connection integrity</p>
                      <p className="text-gray-300 mb-3"><strong>Mitigations:</strong></p>
                      <ul className="list-disc list-inside space-y-1 text-gray-300">
                        <li>Multiple RPC endpoint validation</li>
                        <li>Slot sequence validation</li>
                        <li>Timestamp verification</li>
                        <li>WebSocket health monitoring</li>
                        <li>Automatic failover to backup RPC</li>
                      </ul>
                    </div>
                  </div>
                  
                  <p className="text-gray-400 text-sm mt-8">
                    For the complete threat model, see{' '}
                    <a href="/docs/security/threat-model" className="text-neon-cyan hover:underline">
                      docs/security/threat-model.md
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}


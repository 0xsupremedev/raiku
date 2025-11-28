'use client'

import { useEffect } from 'react'
import Navbar from '@/components/Navbar'
import ReservationCard from '@/components/ReservationCard'
import { useReservationStore } from '@/stores/reservationStore'

export default function Reservations() {
  const { reservations, cancelReservation } = useReservationStore()
  const activeReservations = reservations.filter(
    r => r.status === 'pending' || r.status === 'confirmed'
  )
  const pastReservations = reservations.filter(
    r => r.status === 'executed' || r.status === 'cancelled'
  )
  
  return (
    <div className="min-h-screen bg-obsidian">
      <Navbar />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl font-bold text-white mb-8">My Reservations</h1>
          
          {activeReservations.length > 0 && (
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-white mb-6">Active Reservations</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {activeReservations.map((reservation) => (
                  <ReservationCard
                    key={reservation.reservationId}
                    reservation={reservation}
                    onCancel={() => cancelReservation(reservation.reservationId)}
                  />
                ))}
              </div>
            </div>
          )}
          
          {pastReservations.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">Past Reservations</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {pastReservations.map((reservation) => (
                  <ReservationCard
                    key={reservation.reservationId}
                    reservation={reservation}
                  />
                ))}
              </div>
            </div>
          )}
          
          {reservations.length === 0 && (
            <div className="glass rounded-xl p-12 text-center">
              <p className="text-gray-400 text-lg mb-4">No reservations yet</p>
              <p className="text-gray-500 text-sm">
                Reserve a slot from the dashboard to see it here
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}


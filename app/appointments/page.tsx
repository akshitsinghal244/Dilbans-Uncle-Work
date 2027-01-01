"use client"

import React from "react"
import { Header } from "@/components/header"
import { AppointmentSection } from "@/components/appointment-section"

export default function AppointmentsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <AppointmentSection />
      </main>
    </div>
  )
}

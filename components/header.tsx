"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Menu, X, ChevronDown } from "lucide-react"
import PatientGuideDropdown from "@/components/patient-guide-dropdown"

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [guideOpen, setGuideOpen] = useState(false)
  const [videosOpen, setVideosOpen] = useState(false)

  const closeAll = () => {
    setMenuOpen(false)
    setGuideOpen(false)
    setVideosOpen(false)
  }

  return (
    <header className="sticky top-0 z-[99999] w-full border-b bg-background/95 backdrop-blur">

      {/* Top Bar */}
      <div className="container mx-auto flex items-center justify-between px-4 py-3">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-primary">
            <Image
              src="/top.jpg"
              alt="Dr Pandher"
              fill
              className="object-cover"
            />
          </div>

          <div className="leading-tight">
            <h1 className="text-sm sm:text-base font-semibold">
              Dr. Dilbans Singh Pandher
            </h1>

            <p className="text-xs text-muted-foreground">
              Orthopaedic Surgeon
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 text-sm">

          <Link href="/" className="hover:text-primary">
            Home
          </Link>

          <Link href="/#about" className="hover:text-primary">
            About
          </Link>

          <Link href="/#services" className="hover:text-primary">
            Services
          </Link>

          <PatientGuideDropdown />

          <Link href="/#contact" className="hover:text-primary">
            Contact
          </Link>

          {/* Videos Dropdown */}
          <div className="relative group">

            <button className="flex items-center gap-1 hover:text-primary">
              Videos
              <ChevronDown size={16} />
            </button>

            <div className="absolute left-0 top-full mt-2 w-64 rounded-xl border bg-background shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">

              <div className="py-2 flex flex-col">

                <Link
                  href="/videos"
                  className="px-4 py-2 hover:bg-muted"
                >
                  All Videos
                </Link>

                <Link
                  href="/videos/shoulder"
                  className="px-4 py-2 hover:bg-muted"
                >
                  Shoulder
                </Link>

                <Link
                  href="/videos/elbow"
                  className="px-4 py-2 hover:bg-muted"
                >
                  Elbow
                </Link>

                <Link
                  href="/videos/wrist"
                  className="px-4 py-2 hover:bg-muted"
                >
                  Wrist
                </Link>

                <Link
                  href="/videos/hip"
                  className="px-4 py-2 hover:bg-muted"
                >
                  Hip
                </Link>

                <Link
                  href="/videos/knee"
                  className="px-4 py-2 hover:bg-muted"
                >
                  Knee
                </Link>

                <Link
                  href="/videos/ankle"
                  className="px-4 py-2 hover:bg-muted"
                >
                  Ankle
                </Link>

                <Link
                  href="/videos/back-c-spine"
                  className="px-4 py-2 hover:bg-muted"
                >
                  Back & C-Spine
                </Link>

              </div>

            </div>

          </div>

          <Link href="/registrations" className="hover:text-primary">
            Register
          </Link>

          <Link href="/appointments">
            <Button size="sm">
              Book Appointment
            </Button>
          </Link>

        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

      </div>

      {/* MOBILE MENU */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-[900px]" : "max-h-0"
        }`}
      >

        <div className="px-4 pb-6 pt-3 bg-background border-t">

          <nav className="flex flex-col text-sm">

            <Link
              href="/"
              onClick={closeAll}
              className="py-3 border-b hover:text-primary"
            >
              Home
            </Link>

            <Link
              href="/#about"
              onClick={closeAll}
              className="py-3 border-b hover:text-primary"
            >
              About
            </Link>

            <Link
              href="/#services"
              onClick={closeAll}
              className="py-3 border-b hover:text-primary"
            >
              Services
            </Link>

            {/* Patient Guide */}
            <button
              onClick={() => setGuideOpen(!guideOpen)}
              className="flex items-center justify-between py-3 border-b font-medium"
            >
              Patient Guide

              <ChevronDown
                size={18}
                className={`transition-transform ${
                  guideOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              className={`transition-all duration-300 overflow-hidden ${
                guideOpen ? "max-h-96 py-2" : "max-h-0"
              }`}
            >

              <div className="flex flex-col ml-4 text-muted-foreground">

                <Link
                  href="/patient-guide/acl-pcl-meniscus"
                  onClick={closeAll}
                  className="py-2"
                >
                  ACL PCL Meniscus
                </Link>

                <Link
                  href="/patient-guide/instability"
                  onClick={closeAll}
                  className="py-2"
                >
                  Instability
                </Link>

                <Link
                  href="/patient-guide/rotator-cuff-tear"
                  onClick={closeAll}
                  className="py-2"
                >
                  Rotator cuff tear
                </Link>

                <Link
                  href="/patient-guide/shoulder-replacement"
                  onClick={closeAll}
                  className="py-2"
                >
                  Shoulder replacement
                </Link>

                <Link
                  href="/patient-guide/slap-tear"
                  onClick={closeAll}
                  className="py-2"
                >
                  SLAP tear
                </Link>

                <Link
                  href="/patient-guide/stiff-shoulder"
                  onClick={closeAll}
                  className="py-2"
                >
                  Stiff shoulder
                </Link>

                <Link
                  href="/patient-guide/acl-injury-prevention-exercise-protocol"
                  onClick={closeAll}
                  className="py-2"
                >
                  ACL Injury Prevention Exercise Protocol
                </Link>

              </div>

            </div>

            {/* Videos */}
            <button
              onClick={() => setVideosOpen(!videosOpen)}
              className="flex items-center justify-between py-3 border-b font-medium"
            >
              Videos

              <ChevronDown
                size={18}
                className={`transition-transform ${
                  videosOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              className={`transition-all duration-300 overflow-hidden ${
                videosOpen ? "max-h-[500px] py-2" : "max-h-0"
              }`}
            >

              <div className="flex flex-col ml-4 text-muted-foreground">

                <Link
                  href="/videos"
                  onClick={closeAll}
                  className="py-2"
                >
                  All Videos
                </Link>

                <Link
                  href="/videos/shoulder"
                  onClick={closeAll}
                  className="py-2"
                >
                  Shoulder
                </Link>

                <Link
                  href="/videos/elbow"
                  onClick={closeAll}
                  className="py-2"
                >
                  Elbow
                </Link>

                <Link
                  href="/videos/wrist"
                  onClick={closeAll}
                  className="py-2"
                >
                  Wrist
                </Link>

                <Link
                  href="/videos/hip"
                  onClick={closeAll}
                  className="py-2"
                >
                  Hip
                </Link>

                <Link
                  href="/videos/knee"
                  onClick={closeAll}
                  className="py-2"
                >
                  Knee
                </Link>

                <Link
                  href="/videos/ankle"
                  onClick={closeAll}
                  className="py-2"
                >
                  Ankle
                </Link>

                <Link
                  href="/videos/back-c-spine"
                  onClick={closeAll}
                  className="py-2"
                >
                  Back & C-Spine
                </Link>

              </div>

            </div>

            <Link
              href="/#contact"
              onClick={closeAll}
              className="py-3 border-b hover:text-primary"
            >
              Contact
            </Link>

            <Link
              href="/registrations"
              onClick={closeAll}
              className="py-3 border-b hover:text-primary"
            >
              Register
            </Link>

            <Link
              href="/appointments"
              onClick={closeAll}
              className="mt-4"
            >
              <Button className="w-full">
                Book Appointment
              </Button>
            </Link>

          </nav>

        </div>

      </div>

    </header>
  )
}
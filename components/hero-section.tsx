"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  PlayCircle,
  Award,
  Instagram,
  Facebook,
  Youtube,
  Linkedin,
  ChevronDown,
} from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  const [videosOpen, setVideosOpen] = useState(false)

  return (
    <section className="py-20 bg-gradient-to-br from-background to-muted overflow-visible">
      <div className="container mx-auto px-4">

        {/* Social Media Icons */}
        <div className="flex justify-end gap-3 mb-6">
          <a
            href="https://www.instagram.com/dr_pandher/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-9 h-9 rounded-full border bg-background shadow-sm hover:bg-muted transition"
          >
            <Instagram className="h-4 w-4" />
          </a>

          <a
            href="https://www.facebook.com/dilbans.pandher/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-9 h-9 rounded-full border bg-background shadow-sm hover:bg-muted transition"
          >
            <Facebook className="h-4 w-4" />
          </a>

          <a
            href="https://www.youtube.com/@DilbansPandher"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-9 h-9 rounded-full border bg-background shadow-sm hover:bg-muted transition"
          >
            <Youtube className="h-4 w-4" />
          </a>

          <a
            href="https://in.linkedin.com/in/drpandher?trk=people-guest_people_search-card"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-9 h-9 rounded-full border bg-background shadow-sm hover:bg-muted transition"
          >
            <Linkedin className="h-4 w-4" />
          </a>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start overflow-visible">

          {/* Left Section */}
          <div className="animate-slide-up relative z-50">
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
              Expert Orthopaedic Care with{" "}
              <span className="text-primary">20+ Years</span> of Experience
            </h1>

            <p className="text-xl text-muted-foreground mb-8 text-pretty">
              Specialized in joint replacement, sports medicine, and advanced arthroscopic procedures.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8 relative overflow-visible">

              {/* Videos Dropdown */}
              <div className="relative w-full sm:flex-1 z-[999]">

                <Button
                  size="lg"
                  className="animate-pulse-glow w-full flex items-center justify-center gap-2"
                  onClick={() => setVideosOpen(!videosOpen)}
                >
                  <PlayCircle className="h-5 w-5" />
                  See Videos
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      videosOpen ? "rotate-180" : ""
                    }`}
                  />
                </Button>

                {videosOpen && (
                  <div className="absolute top-full left-0 mt-2 w-full rounded-xl border bg-background shadow-2xl z-[9999] overflow-hidden">

                    <Link
                      href="/videos/shoulder"
                      className="block px-4 py-3 hover:bg-muted transition"
                    >
                      Shoulder
                    </Link>

                    <Link
                      href="/videos/elbow"
                      className="block px-4 py-3 hover:bg-muted transition"
                    >
                      Elbow
                    </Link>

                    <Link
                      href="/videos/wrist"
                      className="block px-4 py-3 hover:bg-muted transition"
                    >
                      Wrist
                    </Link>

                    <Link
                      href="/videos/hip"
                      className="block px-4 py-3 hover:bg-muted transition"
                    >
                      Hip
                    </Link>

                    <Link
                      href="/videos/knee"
                      className="block px-4 py-3 hover:bg-muted transition"
                    >
                      Knee
                    </Link>

                    <Link
                      href="/videos/ankle"
                      className="block px-4 py-3 hover:bg-muted transition"
                    >
                      Ankle
                    </Link>

                    <Link
                      href="/videos/back-c-spine"
                      className="block px-4 py-3 hover:bg-muted transition"
                    >
                      Back & C Spine
                    </Link>

                    <Link
                      href="/videos"
                      className="block px-4 py-3 hover:bg-muted transition font-medium border-t"
                    >
                      All Videos
                    </Link>

                  </div>
                )}
              </div>

              {/* Services Button */}
              <Button
                variant="outline"
                size="lg"
                onClick={() =>
                  document
                    .getElementById("services")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="w-full sm:flex-1"
              >
                View Services
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-2xl font-bold text-primary">20+</div>
                <div className="text-sm text-muted-foreground">
                  Years Experience
                </div>
              </div>

              <div>
                <div className="text-2xl font-bold text-primary">25000+</div>
                <div className="text-sm text-muted-foreground">
                  Surgeries
                </div>
              </div>

              <div>
                <div className="text-2xl font-bold text-primary">2</div>
                <div className="text-sm text-muted-foreground">
                  Hospital Locations
                </div>
              </div>
            </div>
          </div>

          {/* Right Section */}
          <div className="relative z-0 mt-10 lg:mt-0">
            <div className="animate-float">
              <img
                src="/dr-pandher-professional.jpg"
                alt="Dr. Dilbans Singh Pandher"
                className="rounded-2xl shadow-2xl"
              />
            </div>

            <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-4 rounded-xl shadow-lg">
              <Award className="h-8 w-8 mb-2" />
              <div className="text-sm font-semibold">Board Certified</div>
              <div className="text-xs">Orthopaedic Surgeon</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
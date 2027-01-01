"use client"

import { useState } from "react"
import Link from "next/link"
import { ChevronDown } from "lucide-react"

export default function PatientGuideDropdown() {
  const [open, setOpen] = useState(false)

  const sections = [
    { label: "ACL PCL Meniscus", href: "/patient-guide/acl-pcl-meniscus" },
    { label: "Instability", href: "/patient-guide/shoulder-instability" },
    { label: "Rotator cuff tear", href: "/patient-guide/rotator-cuff-tear" },
    { label: "Shoulder replacement", href: "/patient-guide/shoulder-replacement" },
    { label: "SLAP tear", href: "/patient-guide/slap-tear" },
    { label: "Stiff shoulder", href: "/patient-guide/stiff-shoulder" },
    {
      label: "ACL Injury Prevention Exercise Protocol",
      href: "/patient-guide/acl-prevention",
    },
  ]

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-1 hover:text-primary transition-colors"
      >
        Patient Guide
        <ChevronDown
          size={16}
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="absolute left-0 top-full mt-3 w-72 rounded-xl border border-border bg-background shadow-lg z-50">
          <ul className="py-2">
            {sections.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block px-4 py-2 text-sm hover:bg-muted transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

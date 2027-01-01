"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Phone, Mail, MapPin, Clock, ExternalLink } from "lucide-react"

export function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Get in Touch</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Contact Dr. Dilbans Singh Pandher for appointments, consultations, or any orthopaedic concerns.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Phone */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Phone className="h-6 w-6 text-primary" />
                <span>Phone</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-primary mb-2">+91 9876842727</p>
              <p className="text-muted-foreground mb-4">Available for appointments and consultations</p>
              <Button
                variant="outline"
                className="w-full bg-transparent"
                asChild
              >
                <a href="tel:+919876842727">
                  <Phone className="mr-2 h-4 w-4" />
                  Call Now
                </a>
              </Button>
            </CardContent>
          </Card>

          {/* Email */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Mail className="h-6 w-6 text-primary" />
                <span>Email</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg font-semibold text-primary mb-2">dilbans@gmail.com</p>
              <p className="text-muted-foreground mb-4">Send your queries and appointment requests</p>
              <Button variant="outline" className="w-full bg-transparent" asChild>
                <a href="mailto:dilbans@gmail.com">
                  <Mail className="mr-2 h-4 w-4" />
                  Send Email
                </a>
              </Button>
            </CardContent>
          </Card>

          {/* Location 1 */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MapPin className="h-6 w-6 text-primary" />
                <span>Location</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <p className="font-semibold">New Ruby Hospital</p>
                  <p className="text-sm text-muted-foreground">Lajpat Nagar, Jalandhar</p>
                  <div className="flex items-center space-x-1 text-sm text-accent mt-1">
                    <Clock className="h-3 w-3" />
                    <span>Mon-Sat 6-7 PM</span>
                  </div>
                </div>
                <Button variant="outline" className="w-full bg-transparent" asChild>
                  <a
                    href="https://maps.app.goo.gl/bfoTcZzPd9gvHMMv7"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Get Directions
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Location 2 */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MapPin className="h-6 w-6 text-primary" />
                <span>Location</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <p className="font-semibold">SGL Charitable Hospital</p>
                  <p className="text-sm text-muted-foreground">Subhanpur</p>
                  <div className="flex items-center space-x-1 text-sm text-accent mt-1">
                    <Clock className="h-3 w-3" />
                    <span>Mon-Sat 8AM - 1PM</span>
                  </div>
                </div>
                <Button variant="outline" className="w-full bg-transparent" asChild>
                  <a
                    href="https://maps.app.goo.gl/x5JJH1VjD1a1QiER9"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Get Directions
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

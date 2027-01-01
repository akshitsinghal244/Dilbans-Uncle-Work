"use client"
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Clock, MapPin, AlertCircle, Calendar } from "lucide-react"
import DatePicker from "react-datepicker"
import "react-datepicker/dist/react-datepicker.css"

export function AppointmentSection() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [dateError, setDateError] = useState("")
  const [mobileError, setMobileError] = useState("")

  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)

  const maxDate = new Date()
  maxDate.setDate(maxDate.getDate() + 30)

  const isSunday = (date: Date) => date.getDay() === 0

  return (
    <section id="appointment" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Book Your Appointment</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Schedule your consultation with Dr. Dilbans Singh Pandher for expert orthopaedic care.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Appointment Form Card */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="h-6 w-6 text-primary" />
                <span>Appointment Schedule</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-primary/10 p-6 rounded-lg">
                <div className="flex items-center space-x-2 mb-4">
                  <MapPin className="h-5 w-5 text-primary" />
                  <span className="font-semibold">New Ruby Hospital, Jalandhar</span>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>Monday - Saturday: 6:00 PM - 7:00 PM</span>
                  </div>
                  <Badge className="bg-accent text-accent-foreground">Appointments Available</Badge>
                </div>
              </div>

              <div className="bg-muted p-6 rounded-lg">
                <div className="flex items-center space-x-2 mb-4">
                  <MapPin className="h-5 w-5 text-muted-foreground" />
                  <span className="font-semibold">SGL Charitable Hospital, Subhanpur</span>
                </div>
                <div className="flex items-center space-x-2">
                  <AlertCircle className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground"> - Call +91 9592932727 for appointments</span>
                </div>
              </div>

              <form
                id="appointmentForm"
                onSubmit={async (e) => {
                  e.preventDefault()
                  setDateError("")
                  setMobileError("")

                  const form = e.target as HTMLFormElement
                  const formData = new FormData(form)
                  const mobile = formData.get("mobile") as string

                  if (!/^\d{10}$/.test(mobile)) {
                    setMobileError("Mobile number must be exactly 10 digits.")
                    return
                  }

                  if (!selectedDate || isSunday(selectedDate)) {
                    setDateError("Please select a valid date (Sundays are not available).")
                    return
                  }

                  formData.append("date", selectedDate.toISOString().split("T")[0])

                  const response = await fetch("https://formspree.io/f/mqadwojk", {
                    method: "POST",
                    body: formData,
                    headers: { Accept: "application/json" },
                  })

                  if (response.ok) {
                    form.reset()
                    setSelectedDate(null)
                    setIsSubmitted(true)
                  } else {
                    alert("Something went wrong. Please try again.")
                  }
                }}
                className="bg-background border rounded-lg p-6 space-y-4"
              >
                <h3 className="font-semibold text-lg mb-4">Book Your Appointment</h3>

                <div className="space-y-2">
                  <Label htmlFor="patient-name" className="font-medium">Full Name *</Label>
                  <Input
                    id="patient-name"
                    name="fullName"
                    type="text"
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="mobile-number" className="font-medium">Mobile Number *</Label>
                  <Input
                    id="mobile-number"
                    name="mobile"
                    type="tel"
                    placeholder="Enter your mobile number"
                    required
                  />
                  {mobileError && <p className="text-red-600 text-sm">{mobileError}</p>}
                </div>

                <div className="space-y-2">
                  <Label className="font-medium">Preferred Date *</Label>
                  <DatePicker
                    selected={selectedDate}
                    onChange={(date) => setSelectedDate(date)}
                    minDate={tomorrow}
                    maxDate={maxDate}
                    filterDate={(date) => date.getDay() !== 0}
                    placeholderText="Select a date"
                    className="w-full border rounded-md p-2"
                    required
                  />
                  <p className="text-xs text-muted-foreground">
                    Note: Appointments are available Monday-Saturday only
                  </p>
                  {dateError && <p className="text-red-600 text-sm">{dateError}</p>}
                </div>

                <Button type="submit" className="w-full mt-6">Submit Appointment Request</Button>

                {isSubmitted && (
                  <p className="text-green-600 font-semibold mt-4">
                    ✅ Appointment request sent successfully!
                  </p>
                )}
              </form>
            </CardContent>
          </Card>

          {/* What to Expect Card */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle>What to Expect</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">1</div>
                  <div>
                    <h4 className="font-semibold">Initial Consultation</h4>
                    <p className="text-muted-foreground text-sm">
                      Comprehensive evaluation of your condition with detailed medical history review.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">2</div>
                  <div>
                    <h4 className="font-semibold">Diagnostic Assessment</h4>
                    <p className="text-muted-foreground text-sm">
                      Physical examination and review of imaging studies if required.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">3</div>
                  <div>
                    <h4 className="font-semibold">Treatment Plan</h4>
                    <p className="text-muted-foreground text-sm">
                      Personalized treatment recommendations based on your specific needs.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-accent/10 p-4 rounded-lg">
                <h4 className="font-semibold text-foreground mb-2">Please Bring:</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Previous medical records</li>
                  <li>• X-rays, MRI, or CT scans</li>
                  <li>• List of current medications</li>
                  <li>• Insurance information</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"

export default function RegistrationsPage() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formError, setFormError] = useState("")
  const [consentChecked, setConsentChecked] = useState(false)
  const [onMeds, setOnMeds] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setFormError("")

    if (!consentChecked) {
      setFormError("You must agree to the consent to submit the form.")
      return
    }

    const form = e.currentTarget
    const formData = new FormData(form)

    try {
      const response = await fetch(
        "https://script.google.com/macros/s/AKfycbwNwZPzRsrfjAyXze9oJpZJo87P5YtuNcQdVx3h-SFG7YkPEf7ksE3EQ11XIDubjCAT/exec",
        {
          method: "POST",
          body: formData,
        }
      )

      if (response.ok) {
        form.reset()
        setConsentChecked(false)
        setOnMeds(false)
        setIsSubmitted(true)
      } else {
        setFormError("Something went wrong. Please try again.")
      }
    } catch (err) {
      setFormError("Something went wrong. Please try again.")
    }
  }

  return (
    <div className="min-h-screen">
      <Header />

      <main className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
        <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
          Let’s Get You Registered
        </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Fill out the form below to register your details securely.
            </p>
          </div>

          <Card className="max-w-3xl mx-auto hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle>Registration Form</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">

                {/* Full Name */}
                <div className="flex items-center gap-4">
                  <Label htmlFor="fullName" className="w-1/3 text-right">Full Name *</Label>
                  <Input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    className="flex-1 border border-gray-400 rounded-md px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                {/* Date of Birth */}
                <div className="flex items-center gap-4">
                  <Label htmlFor="dob" className="w-1/3 text-right">Date of Birth *</Label>
                  <Input
                    id="dob"
                    name="dob"
                    type="date"
                    required
                    className="flex-1 border border-gray-400 rounded-md px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                {/* Gender */}
                <div className="flex items-center gap-4">
                  <Label htmlFor="gender" className="w-1/3 text-right">Gender *</Label>
                  <Input
                    id="gender"
                    name="gender"
                    type="text"
                    placeholder="Male/Female/Other"
                    required
                    className="flex-1 border border-gray-400 rounded-md px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                {/* Address */}
                <div className="flex items-center gap-4">
                  <Label htmlFor="address" className="w-1/3 text-right">Address *</Label>
                  <Input
                    id="address"
                    name="address"
                    type="text"
                    required
                    className="flex-1 border border-gray-400 rounded-md px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                {/* Phone */}
                <div className="flex items-center gap-4">
                  <Label htmlFor="phone" className="w-1/3 text-right">Phone Number *</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    className="flex-1 border border-gray-400 rounded-md px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                {/* Additional Mobile (Optional) */}
                <div className="flex items-center gap-4">
                  <Label htmlFor="altPhone" className="w-1/3 text-right">Additional Mobile</Label>
                  <Input
                    id="altPhone"
                    name="altPhone"
                    type="tel"
                    placeholder="Optional"
                    className="flex-1 border border-gray-400 rounded-md px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                {/* Height */}
                <div className="flex items-center gap-4">
                  <Label htmlFor="height" className="w-1/3 text-right">Height (cm) *</Label>
                  <Input
                    id="height"
                    name="height"
                    type="number"
                    required
                    className="flex-1 border border-gray-400 rounded-md px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                {/* Weight */}
                <div className="flex items-center gap-4">
                  <Label htmlFor="weight" className="w-1/3 text-right">Weight (kg) *</Label>
                  <Input
                    id="weight"
                    name="weight"
                    type="number"
                    required
                    className="flex-1 border border-gray-400 rounded-md px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                {/* Diagnosis */}
                <div className="flex items-center gap-4">
                  <Label htmlFor="diagnosis" className="w-1/3 text-right">Diagnosis *</Label>
                  <Input
                    id="diagnosis"
                    name="diagnosis"
                    type="text"
                    required
                    className="flex-1 border border-gray-400 rounded-md px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                {/* History */}
                <div className="flex items-start gap-4">
                  <Label htmlFor="history" className="w-1/3 text-right pt-2">Medical History</Label>
                  <Textarea
                    id="history"
                    name="history"
                    rows={4}
                    className="flex-1 border border-gray-400 rounded-md px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                {/* Are you currently on medications? */}
                <div className="flex items-center gap-4">
                  <Label htmlFor="onMeds" className="w-1/3 text-right">Currently on Medications?</Label>
                  <div className="flex items-center gap-2">
                    <label className="flex items-center gap-1">
                      <input
                        type="radio"
                        name="onMeds"
                        value="Yes"
                        checked={onMeds}
                        onChange={() => setOnMeds(true)}
                        className="accent-blue-500"
                        required
                      />
                      Yes
                    </label>
                    <label className="flex items-center gap-1">
                      <input
                        type="radio"
                        name="onMeds"
                        value="No"
                        checked={!onMeds}
                        onChange={() => setOnMeds(false)}
                        className="accent-blue-500"
                      />
                      No
                    </label>
                  </div>
                </div>

                {/* If on meds, specify */}
                {onMeds && (
                  <div className="flex items-start gap-4">
                    <Label htmlFor="medications" className="w-1/3 text-right pt-2">Current Medications</Label>
                    <Textarea
                      id="medications"
                      name="medications"
                      rows={3}
                      className="flex-1 border border-gray-400 rounded-md px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                )}

                {/* Social Media Section */}
                <div className="flex items-start gap-4">
                  <Label htmlFor="instagram" className="w-1/3 text-right pt-2">Instagram</Label>
                  <Input
                    id="instagram"
                    name="instagram"
                    type="text"
                    placeholder="Optional"
                    className="flex-1 border border-gray-400 rounded-md px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <div className="flex items-start gap-4">
                  <Label htmlFor="facebook" className="w-1/3 text-right pt-2">Facebook</Label>
                  <Input
                    id="facebook"
                    name="facebook"
                    type="text"
                    placeholder="Optional"
                    className="flex-1 border border-gray-400 rounded-md px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                {/* Consent */}
                <div className="flex items-start gap-2">
                  <div className="border border-gray-400 rounded-md p-1 flex items-center justify-center">
                    <Checkbox
                      id="consent"
                      name="consent"
                      checked={consentChecked}
                      onCheckedChange={(val: boolean) => setConsentChecked(val)}
                      required
                    />
                  </div>
                  <Label htmlFor="consent" className="text-sm">
                    I understand that this data will be used only for medical purposes and remain confidential
                  </Label>
                </div>

                {/* Polite Note */}
                <p className="text-sm text-muted-foreground">
                  Please submit only once; it may take a moment to process.
                </p>

                {/* Form Error */}
                {formError && <p className="text-red-600 text-sm">{formError}</p>}

                {/* Submit Button */}
                <Button type="submit" className="w-full mt-2">
                  Register
                </Button>

                {/* Success Message */}
                {isSubmitted && (
                  <p className="text-green-600 font-semibold mt-2">
                    ✅ Thank you for registering. Your details have been securely recorded.
                  </p>
                )}

              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}

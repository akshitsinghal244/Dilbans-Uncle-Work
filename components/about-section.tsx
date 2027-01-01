import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, Hospital, Award } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">About Dr. Dilbans Singh Pandher</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            A dedicated orthopaedic surgeon committed to providing exceptional care with advanced surgical techniques and
            personalized treatment plans.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="/dr-pandher-surgery.jpg"
              alt="Dr. Pandher performing arthroscopic surgery"
              className="rounded-2xl shadow-lg"
            />
          </div>

          <div className="space-y-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <Hospital className="h-8 w-8 text-primary mt-1" />
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Hospital Affiliations</h3>
                    <ul className="space-y-2 text-muted-foreground">
                      <li>
                        • <strong>SGL Charitable Hospital, Subhanpur</strong>
                      </li>
                      <li>
                        • <strong>New Ruby Hospital, Jalandhar</strong>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <GraduationCap className="h-8 w-8 text-primary mt-1" />
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Qualifications</h3>
                    <div className="space-y-2">
                      <Badge variant="secondary">MBBS</Badge>
                      <Badge variant="secondary">MS Orthopaedic</Badge>
                      <Badge variant="secondary">M.Ch. (Ortho) U.S. A.I.M.</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <Award className="h-24 w-24 text-primary mt-1" />
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Experience</h3>
                    <p className="text-muted-foreground">
                      With over 20 years of dedicated practice in orthopaedics, Dr. Pandher has established himself as a
                      trusted specialist in joint replacement surgery and advanced arthroscopic procedures.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

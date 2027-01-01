import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const services = [
  {
    image: "/joint.png",
    title: "Joint Replacement Surgery",
    description: "Advanced hip, knee and shoulder replacement procedures using latest techniques and implants including reverse shoulder arthroplasty.",
    badge: "Specialty",
    color: "text-primary",
    width: 80,
    height: 80,
  },
  {
    image: "/sports.png",
    title: "Sports Medicine",
    description: "Comprehensive treatment for sports-related injuries and performance optimization.",
    badge: "Popular",
    color: "text-accent",
    width: 80,
    height: 80,
  },
  {
    image: "/revision.png",
    title: "Revision Arthroplasty",
    description: "Expert solutions for complex joint revisions.",
    badge: "Advanced",
    color: "text-primary",
    width: 80,
    height: 80,
  },
  {
    image: "/trauma.png",
    title: "Trauma Surgery",
    description: "Expert treatment of fractures and orthopaedic trauma cases.",
    badge: "Emergency",
    color: "text-accent",
    width: 80,
    height: 80,
  },
  {
    image: "/arthroscopic.png",
    title: "Arthroscopic Surgery",
    description: "Cutting-edge arthroscopic techniques for precise treatment, minimal discomfort, and rapid recovery.",
    badge: "Minimally Invasive",
    color: "text-primary",
    width: 80,
    height: 80,
  },
  {
    image: "/chat.png",
    title: "Orthopaedic Consultation",
    description: "Comprehensive evaluation and treatment planning for all orthopaedic conditions.",
    badge: "Consultation",
    color: "text-accent",
    width: 80,
    height: 80,
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Specialized Services</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Comprehensive orthopaedic care with cutting-edge techniques and personalized treatment approaches.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group"
            >
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <Image
                    src={service.image}
                    alt={service.title}
                    width={service.width}
                    height={service.height}
                    className={`group-hover:scale-110 transition-transform ${service.color}`}
                  />
                  <Badge variant="outline">{service.badge}</Badge>
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-pretty">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

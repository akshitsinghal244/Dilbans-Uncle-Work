import { Header } from "@/components/header"

export default function ACLPreventionPage() {
  return (
    <>
      <Header />

      <section className="max-w-5xl mx-auto px-4 py-16 space-y-8">

        <header className="space-y-4">
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">
            ACL Injury Prevention Exercise Protocol
          </h1>

          <p className="text-muted-foreground">
            This video demonstrates an ACL injury prevention exercise program
            designed to improve knee stability, strength, and neuromuscular
            control. Regular performance of these exercises can significantly
            reduce the risk of ACL injuries in athletes and active individuals.
          </p>
        </header>

        <div className="w-full aspect-video rounded-xl overflow-hidden shadow-lg">
          <iframe
            className="w-full h-full"
            src="https://www.youtube.com/embed/2q7S2pBeZ6k"
            title="ACL Injury Prevention Exercise Protocol"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

      </section>
    </>
  )
}

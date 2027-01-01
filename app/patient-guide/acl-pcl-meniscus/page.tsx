import { Header } from "@/components/header"

export default function ACLPCLMeniscusPage() {
  return (
    <>
      <Header />

      <main className="max-w-5xl mx-auto px-4 py-16 space-y-12">

        <header className="space-y-4">
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">
            ACL, PCL & Meniscus Injuries
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground">
            Injuries to the ACL, PCL, and meniscus are common causes of knee
            instability, pain, and long-term joint damage, especially in active
            individuals and athletes.
          </p>
        </header>

        <section className="space-y-4">
          <p className="text-muted-foreground">
            The ACL and PCL are major stabilizing ligaments of the knee. They
            control forward, backward, and rotational movement between the thigh
            and leg bones.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="w-full h-64 rounded-xl bg-muted flex items-center justify-center text-sm text-muted-foreground">
              Knee ligament anatomy image
            </div>
            <div className="w-full h-64 rounded-xl bg-muted flex items-center justify-center text-sm text-muted-foreground">
              ACL / PCL injury diagram
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Meniscus Injuries</h2>
          <p className="text-muted-foreground">
            Meniscal injuries often occur with ACL tears. The meniscus acts as a
            shock absorber and helps distribute load across the knee joint.
          </p>

          <div className="w-full h-64 rounded-xl bg-muted flex items-center justify-center text-sm text-muted-foreground">
            Meniscus tear illustration
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">How ACL Injuries Occur</h2>
          <p className="text-muted-foreground">
            ACL injuries commonly occur during non-contact movements such as
            pivoting, sudden stops, or awkward landings. A popping sensation and
            rapid swelling are common symptoms.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="w-full h-64 rounded-xl bg-muted flex items-center justify-center text-sm text-muted-foreground">
              Sports injury mechanism image
            </div>
            <div className="w-full h-64 rounded-xl bg-muted flex items-center justify-center text-sm text-muted-foreground">
              MRI / diagnostic image
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">
            Treatment & Reconstruction
          </h2>
          <p className="text-muted-foreground">
            ACL reconstruction is recommended when knee instability affects daily
            life or sports participation. Surgery restores stability and reduces
            the risk of further joint damage.
          </p>

          <div className="w-full h-64 rounded-xl bg-muted flex items-center justify-center text-sm text-muted-foreground">
            ACL reconstruction illustration
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Rehabilitation</h2>
          <p className="text-muted-foreground">
            Rehabilitation typically lasts around six months and focuses on
            restoring strength, mobility, balance, and confidence in the knee.
          </p>

          <div className="w-full h-64 rounded-xl bg-muted flex items-center justify-center text-sm text-muted-foreground">
            Physiotherapy / rehab image
          </div>
        </section>

      </main>
    </>
  )
}

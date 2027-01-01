import { Header } from "@/components/header"

export default function SlapTearPage() {
  return (
    <>
      <Header />

      <section className="max-w-5xl mx-auto px-4 py-16 space-y-12">

        <header className="space-y-4">
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">
            SLAP Tear
          </h1>

          <p className="text-muted-foreground">
            SLAP tear is an acronym for <strong>Superior Labrum Anterior to Posterior</strong>.
            It refers to an injury to the top portion of the labrum, the cartilage
            rim that surrounds the shoulder socket.
          </p>

          <p className="text-muted-foreground">
            The labrum helps stabilize the shoulder joint. When this structure
            tears, it can cause pain, instability, and difficulty performing
            overhead activities.
          </p>
        </header>


        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">
            Causes of SLAP Tear
          </h2>

          <p className="text-muted-foreground">
            SLAP tears are commonly seen in athletes who perform repetitive
            overhead motions such as throwing sports.
          </p>

          <p className="text-muted-foreground">
            In non-athletes, the injury may occur after sudden traction on the
            shoulder such as falling from height, sudden jerking of the arm,
            holding onto an overhead bar in a moving vehicle, or a sudden pull
            from a dog leash.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div className="w-full h-64 rounded-xl bg-muted flex items-center justify-center text-sm text-muted-foreground">
              SLAP tear anatomical diagram
            </div>

            <div className="w-full h-64 rounded-xl bg-muted flex items-center justify-center text-sm text-muted-foreground">
              Shoulder labrum injury illustration
            </div>

          </div>
        </section>


        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">
            Symptoms
          </h2>

          <p className="text-muted-foreground">
            Patients with a SLAP tear may experience deep shoulder pain,
            clicking sensations, weakness, or difficulty lifting the arm
            overhead.
          </p>

          <p className="text-muted-foreground">
            The symptoms can sometimes be subtle and are occasionally missed
            during initial evaluation.
          </p>

          <div className="w-full h-64 rounded-xl bg-muted flex items-center justify-center text-sm text-muted-foreground">
            MRI scan showing SLAP tear
          </div>

        </section>


        <section className="space-y-4">

          <h2 className="text-2xl font-semibold">
            Diagnosis
          </h2>

          <p className="text-muted-foreground">
            Diagnosis of a SLAP tear is made through clinical examination and
            confirmed with MRI imaging performed at a specialized center.
          </p>

          <p className="text-muted-foreground">
            Minor Grade I tears may sometimes be treated conservatively with
            physiotherapy and shoulder rehabilitation exercises.
          </p>

        </section>


        <section className="space-y-4">

          <h2 className="text-2xl font-semibold">
            Arthroscopic SLAP Repair
          </h2>

          <p className="text-muted-foreground">
            Full thickness SLAP tears (Grade II, III, or IV) typically require
            arthroscopic surgical repair. This procedure is performed through
            small keyhole incisions using specialized instruments and a camera.
          </p>

          <p className="text-muted-foreground">
            The torn labrum is reattached to the bone using small suture
            anchors. This technique allows restoration of stability while
            minimizing surgical trauma.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div className="w-full h-64 rounded-xl bg-muted flex items-center justify-center text-sm text-muted-foreground">
              Arthroscopic SLAP repair illustration
            </div>

            <div className="w-full h-64 rounded-xl bg-muted flex items-center justify-center text-sm text-muted-foreground">
              Labral repair anchor diagram
            </div>

          </div>

        </section>


        <section className="space-y-4">

          <h2 className="text-2xl font-semibold">
            Recovery
          </h2>

          <p className="text-muted-foreground">
            Patients usually return home the day after surgery and can resume
            light work within about one week.
          </p>

          <p className="text-muted-foreground">
            The repaired labrum typically heals within six weeks. A supervised
            shoulder rehabilitation program helps restore strength and range of
            motion.
          </p>

          <p className="text-muted-foreground">
            Athletes may return to sports activities after approximately
            four to six months depending on recovery progress.
          </p>

          <div className="w-full h-64 rounded-xl bg-muted flex items-center justify-center text-sm text-muted-foreground">
            Shoulder rehabilitation after SLAP repair
          </div>

        </section>

      </section>
    </>
  )
}

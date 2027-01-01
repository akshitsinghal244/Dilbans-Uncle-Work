import { Header } from "@/components/header"

export default function StiffShoulderPage() {
  return (
    <>
      <Header />

      <section className="max-w-5xl mx-auto px-4 py-16 space-y-12">

        <header className="space-y-4">
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">
            Stiff Shoulder (Frozen Shoulder)
          </h1>

          <p className="text-muted-foreground">
            Frozen shoulder, also known as adhesive capsulitis, is a condition
            characterized by progressive stiffness and pain in the shoulder
            joint.
          </p>

          <p className="text-muted-foreground">
            The condition occurs when the capsule surrounding the shoulder
            joint becomes inflamed and tight, restricting normal movement.
          </p>
        </header>


        <section className="space-y-4">

          <h2 className="text-2xl font-semibold">
            Symptoms
          </h2>

          <p className="text-muted-foreground">
            Patients with frozen shoulder typically experience pain and a
            gradual loss of shoulder motion. Simple activities such as
            reaching overhead, dressing, or combing hair may become
            difficult.
          </p>

          <p className="text-muted-foreground">
            The stiffness can significantly affect daily activities and
            quality of life.
          </p>

          <div className="w-full h-64 rounded-xl bg-muted flex items-center justify-center text-sm text-muted-foreground">
            Frozen shoulder movement restriction illustration
          </div>

        </section>


        <section className="space-y-4">

          <h2 className="text-2xl font-semibold">
            Non-Surgical Treatment
          </h2>

          <p className="text-muted-foreground">
            Most patients with frozen shoulder can be successfully treated
            with a structured shoulder rehabilitation program focused on
            restoring range of motion and strengthening the muscles around
            the joint.
          </p>

          <p className="text-muted-foreground">
            At our clinic, patients participate in a supervised exercise
            program for approximately two weeks. Progress is assessed based
            on improvement in pain relief, movement, and strength.
          </p>

          <p className="text-muted-foreground">
            If significant improvement occurs, patients continue the program
            at home for several weeks to maintain recovery.
          </p>

        </section>


        <section className="space-y-4">

          <h2 className="text-2xl font-semibold">
            Arthroscopic Treatment
          </h2>

          <p className="text-muted-foreground">
            In patients who do not respond adequately to rehabilitation,
            arthroscopic surgery may be considered.
          </p>

          <p className="text-muted-foreground">
            This procedure involves releasing the tight capsule and removing
            adhesions that restrict movement within the shoulder joint.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div className="w-full h-64 rounded-xl bg-muted flex items-center justify-center text-sm text-muted-foreground">
              Arthroscopic capsular release illustration
            </div>

            <div className="w-full h-64 rounded-xl bg-muted flex items-center justify-center text-sm text-muted-foreground">
              Shoulder adhesiolysis surgical diagram
            </div>

          </div>

        </section>


        <section className="space-y-4">

          <h2 className="text-2xl font-semibold">
            Recovery
          </h2>

          <p className="text-muted-foreground">
            Patients usually go home the next day after surgery. Rehabilitation
            begins immediately to restore movement and prevent stiffness from
            returning.
          </p>

          <p className="text-muted-foreground">
            Pain relief often occurs quickly, while full restoration of
            movement may take several weeks depending on the severity and
            duration of stiffness before treatment.
          </p>

          <div className="w-full h-64 rounded-xl bg-muted flex items-center justify-center text-sm text-muted-foreground">
            Frozen shoulder recovery physiotherapy
          </div>

        </section>

      </section>
    </>
  )
}

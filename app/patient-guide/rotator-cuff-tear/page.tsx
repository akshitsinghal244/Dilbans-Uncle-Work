import { Header } from "@/components/header"

export default function RotatorCuffTearPage() {
  return (
    <>
      <Header />

      <section className="max-w-5xl mx-auto px-4 py-16 space-y-12">

        <header className="space-y-4">
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">
            Rotator Cuff Tear
          </h1>

          <p className="text-muted-foreground">
            The rotator cuff is a group of muscles and tendons that stabilize the
            shoulder joint and allow the arm to lift and rotate. These muscles
            play a crucial role in daily activities such as reaching overhead,
            lifting objects, and performing sports movements.
          </p>

          <p className="text-muted-foreground">
            Rotator cuff tears are common, particularly in individuals over the
            age of 50. They often occur gradually due to wear and tear of the
            tendons, but can also happen after trauma such as a fall or sudden
            lifting injury.
          </p>
        </header>


        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">
            Causes of Rotator Cuff Tear
          </h2>

          <p className="text-muted-foreground">
            Degeneration of the rotator cuff tendons over time is the most
            frequent cause of a tear. As the tendon weakens, even a minor injury
            such as slipping in the bathroom or lifting a heavy object may cause
            a full thickness tear.
          </p>

          <p className="text-muted-foreground">
            In athletes or active individuals, repetitive overhead activity can
            also lead to rotator cuff damage.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div className="w-full h-64 rounded-xl bg-muted flex items-center justify-center text-sm text-muted-foreground">
              Rotator cuff anatomy illustration
            </div>

            <div className="w-full h-64 rounded-xl bg-muted flex items-center justify-center text-sm text-muted-foreground">
              Rotator cuff tear diagram
            </div>

          </div>
        </section>


        <section className="space-y-4">

          <h2 className="text-2xl font-semibold">
            Symptoms
          </h2>

          <p className="text-muted-foreground">
            Patients with rotator cuff tear commonly experience pain along the
            side of the shoulder and upper arm. The pain often worsens when
            lifting the arm or performing overhead activities.
          </p>

          <p className="text-muted-foreground">
            Many patients also notice weakness in the shoulder and difficulty
            raising the arm above shoulder level.
          </p>

          <div className="w-full h-64 rounded-xl bg-muted flex items-center justify-center text-sm text-muted-foreground">
            MRI / ultrasound diagnostic image placeholder
          </div>

        </section>


        <section className="space-y-4">

          <h2 className="text-2xl font-semibold">
            Diagnosis
          </h2>

          <p className="text-muted-foreground">
            Diagnosis of rotator cuff tears is typically made through clinical
            examination and imaging studies such as ultrasound or MRI scans.
          </p>

          <p className="text-muted-foreground">
            Imaging helps determine whether the tear is partial or full
            thickness and assists in planning the most appropriate treatment.
          </p>

        </section>


        <section className="space-y-4">

          <h2 className="text-2xl font-semibold">
            Treatment Options
          </h2>

          <p className="text-muted-foreground">
            Partial tears may often be managed with a structured shoulder
            rehabilitation program focusing on strengthening and restoring
            movement.
          </p>

          <p className="text-muted-foreground">
            However, full thickness rotator cuff tears usually require surgical
            repair. Without repair, the tear may enlarge over time and shoulder
            function may deteriorate.
          </p>

        </section>


        <section className="space-y-4">

          <h2 className="text-2xl font-semibold">
            Arthroscopic Rotator Cuff Repair
          </h2>

          <p className="text-muted-foreground">
            Modern rotator cuff repair is commonly performed using arthroscopic
            keyhole surgery. Small incisions are used to insert a camera and
            specialized instruments into the shoulder joint.
          </p>

          <p className="text-muted-foreground">
            The torn tendon is repaired using specialized suture anchors which
            securely reattach the tendon to the bone.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div className="w-full h-64 rounded-xl bg-muted flex items-center justify-center text-sm text-muted-foreground">
              Arthroscopic rotator cuff repair illustration
            </div>

            <div className="w-full h-64 rounded-xl bg-muted flex items-center justify-center text-sm text-muted-foreground">
              Surgical anchor repair diagram
            </div>

          </div>

        </section>


        <section className="space-y-4">

          <h2 className="text-2xl font-semibold">
            Recovery and Outcomes
          </h2>

          <p className="text-muted-foreground">
            Patients usually go home the day after surgery. Early rehabilitation
            helps restore shoulder motion and strength.
          </p>

          <p className="text-muted-foreground">
            Most patients return to light work within a week. Athletes and
            individuals involved in heavy physical activity may require a longer
            rehabilitation period before returning to full activity.
          </p>

          <div className="w-full h-64 rounded-xl bg-muted flex items-center justify-center text-sm text-muted-foreground">
            Post-operative physiotherapy / rehabilitation image
          </div>

        </section>


      </section>
    </>
  )
}

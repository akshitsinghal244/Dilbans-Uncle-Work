import { Header } from "@/components/header"

export default function InstabilityPage() {
  return (
    <>
      <Header />

      <section className="max-w-5xl mx-auto px-4 py-16 space-y-12">

        <header className="space-y-4">
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">
            Shoulder Instability
          </h1>

          <p className="text-base leading-relaxed text-muted-foreground">
            The shoulder joint has the greatest range of motion of any joint in the
            human body. This allows excellent mobility but also makes the joint
            more vulnerable to instability and dislocation.
          </p>

          <p className="text-muted-foreground">
            Shoulder instability occurs when the structures that stabilize the
            shoulder become damaged, allowing the head of the humerus to slip
            partially or completely out of the socket (glenoid).
          </p>
        </header>


        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Why Shoulder Instability Occurs</h2>

          <p className="text-muted-foreground">
            The most common cause of shoulder instability is a traumatic
            dislocation. When the shoulder dislocates, the supporting ligaments
            and cartilage (labrum) may tear, weakening the joint and making
            future dislocations more likely.
          </p>

          <p className="text-muted-foreground">
            In younger and active individuals, the chance of recurrent
            dislocation after the first injury can be very high. Repeated
            dislocations progressively damage the stabilizing structures of
            the shoulder.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="w-full h-64 rounded-xl bg-muted flex items-center justify-center text-sm text-muted-foreground">
              Shoulder dislocation diagram
            </div>

            <div className="w-full h-64 rounded-xl bg-muted flex items-center justify-center text-sm text-muted-foreground">
              Labrum / ligament injury illustration
            </div>
          </div>
        </section>


        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">
            Consequences of Repeated Dislocation
          </h2>

          <p className="text-muted-foreground">
            Each episode of shoulder dislocation can cause further injury to the
            joint. Over time, repeated instability may lead to permanent damage
            to the cartilage and surrounding tissues.
          </p>

          <p className="text-muted-foreground">
            If left untreated, recurrent dislocations can result in chronic pain,
            weakness, nerve injury, and early development of shoulder arthritis.
            Early diagnosis and treatment help prevent long-term joint damage.
          </p>

          <div className="w-full h-64 rounded-xl bg-muted flex items-center justify-center text-sm text-muted-foreground">
            Shoulder instability MRI / diagnostic image
          </div>
        </section>


        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">
            Arthroscopic Bankart Repair
          </h2>

          <p className="text-muted-foreground">
            Modern treatment of recurrent shoulder instability is commonly
            performed using arthroscopic surgery known as Bankart repair.
            Through small keyhole incisions, the torn labrum is repaired and
            reattached to the bone using specialized anchors.
          </p>

          <p className="text-muted-foreground">
            Compared with traditional open surgery, arthroscopic repair produces
            smaller scars, less pain, and a faster recovery while restoring
            stability to the shoulder joint.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="w-full h-64 rounded-xl bg-muted flex items-center justify-center text-sm text-muted-foreground">
              Arthroscopic shoulder surgery illustration
            </div>

            <div className="w-full h-64 rounded-xl bg-muted flex items-center justify-center text-sm text-muted-foreground">
              Bankart repair surgical diagram
            </div>
          </div>
        </section>


        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">
            Recovery and Rehabilitation
          </h2>

          <p className="text-muted-foreground">
            After arthroscopic repair, patients typically return home the next
            day. A structured rehabilitation program is essential to restore
            strength, movement, and stability in the shoulder.
          </p>

          <p className="text-muted-foreground">
            Most patients regain good range of motion and shoulder strength
            within a few months, although return to heavy sports activities may
            take longer depending on the individual recovery process.
          </p>

          <div className="w-full h-64 rounded-xl bg-muted flex items-center justify-center text-sm text-muted-foreground">
            Shoulder physiotherapy / rehabilitation image
          </div>
        </section>

      </section>
    </>
  )
}

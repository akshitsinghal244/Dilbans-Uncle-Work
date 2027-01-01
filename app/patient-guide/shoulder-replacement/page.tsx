import { Header } from "@/components/header"

export default function ShoulderReplacementPage() {
  return (
    <>
      <Header />

      <section className="max-w-5xl mx-auto px-4 py-16 space-y-12">

        <header className="space-y-4">
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">
            Shoulder Replacement
          </h1>

          <p className="text-muted-foreground">
            Shoulder replacement surgery is a highly effective treatment for
            relieving severe shoulder pain and restoring function. The procedure
            was first performed in the 1950s to treat complex shoulder fractures
            and is now commonly used for a variety of painful shoulder conditions.
          </p>

          <p className="text-muted-foreground">
            When non-surgical treatments such as medication, physiotherapy, or
            injections no longer provide relief, shoulder replacement surgery may
            be recommended. The goal of the procedure is to reduce pain and allow
            patients to return to normal daily activities.
          </p>
        </header>


        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">
            Shoulder Anatomy
          </h2>

          <p className="text-muted-foreground">
            The shoulder joint is made up of three bones: the humerus (upper arm
            bone), the scapula (shoulder blade), and the clavicle (collarbone).
            It is a ball-and-socket joint where the head of the humerus fits into
            a shallow socket in the scapula called the glenoid.
          </p>

          <p className="text-muted-foreground">
            The surfaces of these bones are covered with articular cartilage,
            which allows smooth movement of the joint. A thin membrane called the
            synovial membrane produces lubricating fluid that reduces friction
            within the joint.
          </p>

          <p className="text-muted-foreground">
            Muscles and tendons surrounding the shoulder provide stability and
            allow the shoulder to move through a wider range of motion than any
            other joint in the body.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="w-full h-64 rounded-xl bg-muted flex items-center justify-center text-sm text-muted-foreground">
              Shoulder joint anatomy diagram
            </div>

            <div className="w-full h-64 rounded-xl bg-muted flex items-center justify-center text-sm text-muted-foreground">
              Shoulder replacement implant illustration
            </div>
          </div>
        </section>


        <section className="space-y-4">

          <h2 className="text-2xl font-semibold">
            What Happens During Shoulder Replacement
          </h2>

          <p className="text-muted-foreground">
            During shoulder replacement surgery, the damaged portions of the
            shoulder joint are removed and replaced with artificial components
            known as prostheses.
          </p>

          <p className="text-muted-foreground">
            Depending on the condition of the joint, the procedure may involve
            replacing only the head of the humerus (the ball) or replacing both
            the ball and the socket (glenoid).
          </p>

        </section>


        <section className="space-y-4">

          <h2 className="text-2xl font-semibold">
            Conditions That May Require Shoulder Replacement
          </h2>

          <p className="text-muted-foreground">
            Several conditions can cause severe shoulder pain and joint damage
            that may eventually require shoulder replacement surgery.
          </p>

          <ul className="list-disc pl-6 text-muted-foreground space-y-2">
            <li>
              Osteoarthritis (degenerative joint disease)
            </li>
            <li>
              Rheumatoid arthritis
            </li>
            <li>
              Post-traumatic arthritis following injury
            </li>
            <li>
              Rotator cuff tear arthropathy
            </li>
            <li>
              Avascular necrosis (osteonecrosis)
            </li>
            <li>
              Severe fractures of the shoulder joint
            </li>
            <li>
              Failed previous shoulder replacement surgery
            </li>
          </ul>

        </section>


        <section className="space-y-4">

          <h2 className="text-2xl font-semibold">
            Orthopaedic Evaluation
          </h2>

          <p className="text-muted-foreground">
            Before recommending surgery, an orthopaedic surgeon performs a
            comprehensive evaluation that includes medical history, physical
            examination, and imaging studies.
          </p>

          <p className="text-muted-foreground">
            X-rays are used to assess the extent of joint damage and evaluate the
            condition of the bone. In some cases, additional tests such as MRI,
            blood tests, or bone scans may be required to assess the surrounding
            tissues and confirm the diagnosis.
          </p>

        </section>


        <section className="space-y-4">

          <h2 className="text-2xl font-semibold">
            Types of Shoulder Replacement
          </h2>

          <p className="text-muted-foreground">
            There are several types of shoulder replacement procedures. The
            choice depends on the patient’s condition, bone quality, and the
            integrity of the rotator cuff tendons.
          </p>

          <p className="text-muted-foreground">
            In a total shoulder replacement, the damaged joint surfaces are
            replaced with a polished metal ball attached to a stem and a plastic
            socket component. These implants come in different sizes and are
            selected according to the patient’s anatomy.
          </p>

          <p className="text-muted-foreground">
            Patients with severe osteoarthritis and an intact rotator cuff are
            typically good candidates for total shoulder replacement surgery.
          </p>

          <div className="w-full h-64 rounded-xl bg-muted flex items-center justify-center text-sm text-muted-foreground">
            Before and after shoulder replacement X-ray comparison
          </div>

        </section>


      </section>
    </>
  )
}

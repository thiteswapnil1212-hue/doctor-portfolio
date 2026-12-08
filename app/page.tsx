import { DoctorCard } from "@/components/DoctorCard";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HomeAboutCopy, HomeAwards, HomeContactInfo, HomeDoctorProfile, HomeExperience, HomeInnovations, HomeSocialLinks, HomeTestimonials, HomeTreatments } from "./HomeLocalContent";
import { doctor } from "@/data/doctor";

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal">{eyebrow}</p>
      <h2 className="mt-3 font-display text-3xl leading-tight text-ink sm:text-4xl">{title}</h2>
      {description ? <p className="mt-4 leading-7 text-muted">{description}</p> : null}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Header brandName={doctor.name} />
      <main>
        <section className="overflow-hidden bg-white">
          <div className="mx-auto grid min-w-0 max-w-7xl grid-cols-1 items-center gap-10 px-5 pt-12 pb-4 sm:px-8 sm:pt-16 sm:pb-6 lg:grid-cols-[1fr_.92fr] lg:gap-20 lg:px-10 lg:pt-20 lg:pb-8">
            <div className="min-w-0 max-w-xl lg:py-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal">Dentist · {doctor.qualifications}</p>
              <div className="mt-5 h-px w-14 bg-[#C9A86A]" aria-hidden="true" />
              <h1 className="mt-6 max-w-lg font-display text-[2.65rem] font-medium leading-[1.08] tracking-[-0.035em] text-teal-dark sm:text-6xl lg:text-[4.25rem]">{doctor.name}</h1>
              <p className="mt-5 text-base font-semibold tracking-wide text-ink sm:text-lg">{doctor.qualifications}</p>
              <div className="hero-specializations mt-3 [&_span]:transition-colors [&_span]:duration-200 [&_span:hover]:border-teal [&_span:hover]:bg-[#E8F2F0]">
                <HomeDoctorProfile />
              </div>
              <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2">
                <a href={`tel:${doctor.phone.replaceAll(" ", "")}`} className="flex min-h-12 w-full items-center justify-center rounded-full bg-teal px-5 text-sm font-semibold text-white transition-colors hover:bg-teal-dark">Call</a>
                <a href={`https://wa.me/${doctor.whatsapp}`} className="flex min-h-12 w-full items-center justify-center rounded-full border border-teal/30 px-5 text-sm font-semibold text-teal transition-colors hover:border-teal">WhatsApp</a>
              </div>
            </div>
            <div className="relative mx-auto min-w-0 w-full max-w-[34rem] lg:ml-auto">
              <DoctorCard className="hero-portrait relative min-h-[300px] min-w-0 w-full [&_figcaption]:mt-4 sm:min-h-[430px] [&>img]:[object-position:50%_25%]" />
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-2 lg:items-center lg:gap-20 lg:px-10">
          <DoctorCard className="order-2 min-h-[280px] lg:order-1" />
          <div className="order-1 lg:order-2">
            <div className="max-w-2xl"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal">About the doctor</p><h2 className="mt-3 font-display text-3xl leading-tight text-ink sm:text-4xl">Care built around clarity and comfort.</h2><HomeAboutCopy /></div>
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-[#F7FAF9] p-5"><p className="text-xs uppercase tracking-wider text-muted">Qualifications</p><p className="mt-2 font-semibold text-ink">{doctor.qualifications}</p></div>
              <div className="rounded-2xl bg-[#F7FAF9] p-5"><p className="text-xs uppercase tracking-wider text-muted">Experience</p><HomeExperience /></div>
            </div>
          </div>
        </section>

        <section className="bg-[#F7FAF9]">
          <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:px-10">
            <SectionHeading eyebrow="Professional recognition" title="Awards and achievements" />
            <HomeAwards />
          </div>
        </section>

        <section className="bg-[#F7FAF9]">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <SectionHeading eyebrow="Our treatments" title="Care for every stage of your smile." description="Explore the services available at the clinic." />
              <a href="/treatments" className="shrink-0 text-sm font-semibold text-teal hover:text-teal-dark">View all treatments <span aria-hidden="true">→</span></a>
            </div>
            <HomeTreatments />
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 pt-16 pb-8 sm:px-8 sm:pt-20 sm:pb-10 lg:px-10">
          <SectionHeading eyebrow="Modern dental care" title="Innovation" />
          <HomeInnovations />
        </section>

        <section className="bg-[#F7FAF9]">
          <div className="mx-auto max-w-7xl px-5 pt-8 pb-4 sm:px-8 sm:pt-10 sm:pb-6 lg:px-10">
            <SectionHeading eyebrow="Stay connected" title="Follow" />
            <HomeSocialLinks />
          </div>
        </section>

        <section className="bg-[#F7FAF9]">
          <div className="mx-auto max-w-7xl px-5 pt-8 pb-8 sm:px-8 sm:pt-10 sm:pb-10 lg:px-10">
            <SectionHeading eyebrow="Patient experiences" title="A little reassurance goes a long way." description="Shared feedback from patients." />
            <HomeTestimonials />
          </div>
        </section>

        <section id="clinic" className="bg-[#F7FAF9]">
          <div className="mx-auto max-w-7xl px-5 py-7 sm:px-8 sm:py-8 lg:px-10">
            <div className="border-t border-slate-200 pt-5 sm:flex sm:items-start sm:justify-between sm:gap-10">
              <div className="shrink-0"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal">Contact</p><h2 className="mt-2 font-display text-xl text-ink">{doctor.clinicName}</h2></div>
              <HomeContactInfo />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

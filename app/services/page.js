import SafeImage from "../components/SafeImage";
import { Reveal, ZoomIn } from "../components/Motion";
import { ArrowRight } from "../components/Icons";
import ServicesHero from "../components/ServicesHero";
import Footer from "../components/Footer";
import BookingModal from "../components/BookingModal";
import { SERVICES, STEPS } from "./data";

export const metadata = {
  title: "Services | Dentora",
  description:
    "Dental checkups, teeth cleaning, tooth fillings, gum treatment and retainers at Dentora.",
};

const TAG =
  "inline-block rounded-md border border-slate-300 bg-white px-2 py-1 text-[0.625rem] font-medium text-slate-600";

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />

      {/* Intro */}
      <section
        id="treatments"
        className="mx-auto w-full max-w-[120rem] scroll-mt-4 px-4 pt-16 sm:px-8 sm:pt-24"
      >
        <div className="grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <span className={TAG}>What We Offer</span>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-7">
            <h2 className="max-w-[24ch] text-[clamp(1.6rem,3vw,2.6rem)] font-medium leading-[1.15] tracking-tight text-slate-900">
              Five treatments, one calm approach to your care.
            </h2>
          </Reveal>
        </div>
      </section>

      {/* One row per treatment */}
      <section className="mx-auto w-full max-w-[120rem] px-4 py-16 sm:px-8 sm:py-24">
        <div className="space-y-20 sm:space-y-28">
          {SERVICES.map((s, i) => (
            <article
              key={s.id}
              id={s.id}
              className={`flex scroll-mt-4 flex-col gap-8 lg:items-center lg:gap-16 ${i % 2 ? "lg:flex-row-reverse" : "lg:flex-row"
                }`}
            >
              <Reveal className="w-full lg:basis-1/2">
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-gradient-to-br from-slate-200 to-slate-400">
                  <ZoomIn>
                    <SafeImage
                      src={s.image}
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </ZoomIn>
                </div>
              </Reveal>

              <div className="lg:basis-1/2">
                <Reveal>
                  <span className={TAG}>{s.tag}</span>
                </Reveal>
                <Reveal delay={100}>
                  <h2 className="mt-5 text-[clamp(1.6rem,3vw,2.6rem)] font-medium leading-[1.15] tracking-tight text-slate-900">
                    {s.name}
                  </h2>
                </Reveal>
                <Reveal delay={200}>
                  <p className="mt-4 max-w-[28rem] text-sm leading-relaxed text-slate-600">{s.summary}</p>

                  <dl className="mt-6 max-w-[28rem] divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white text-xs">
                    <div className="grid gap-1 px-4 py-3.5 sm:grid-cols-[6.5rem_1fr] sm:gap-4">
                      <dt className="font-medium text-slate-900">Good for</dt>
                      <dd className="leading-relaxed text-slate-600">{s.goodFor}</dd>
                    </div>
                    <div className="grid gap-1 px-4 py-3.5 sm:grid-cols-[6.5rem_1fr] sm:gap-4">
                      <dt className="font-medium text-slate-900">What happens</dt>
                      <dd className="leading-relaxed text-slate-600">{s.happens}</dd>
                    </div>
                  </dl>

                  <a
                    href="#contact"
                    data-book={s.name}
                    className="group mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-[#2BA7C4] px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-[#2BA7C4]/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#2398b3] active:scale-95 motion-reduce:transform-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2BA7C4]"
                  >
                    Book {s.name}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none" />
                  </a>
                </Reveal>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* How booking works */}
      <section className="mx-auto w-full max-w-[120rem] px-4 pb-16 sm:px-8 sm:pb-24">
        <Reveal>
          <span className={TAG}>How It Works</span>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="mt-5 max-w-[24ch] text-[clamp(1.6rem,3vw,2.6rem)] font-medium leading-[1.15] tracking-tight text-slate-900">
            From booking to a healthier smile in four steps.
          </h2>
        </Reveal>

        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={i * 120}>
                <div className="border-t border-slate-300 pt-4">
                  <p className="text-xs font-medium text-[#2BA7C4]">Step {i + 1}</p>
                  <h3 className="mt-2 text-base font-medium text-slate-900">{step.title}</h3>
                  <p className="mt-1.5 max-w-[18rem] text-xs leading-relaxed text-slate-500">{step.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {/* Closing call to action */}
      <section className="mx-auto w-full max-w-[120rem] px-4 sm:px-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-8 rounded-3xl bg-[#2BA7C4] p-7 text-white sm:p-12 lg:flex-row lg:items-center">
            <div>
              <h2 className="max-w-[20ch] text-[clamp(1.6rem,3vw,2.6rem)] font-medium leading-[1.15] tracking-tight">
                Ready for a healthier smile?
              </h2>
              <p className="mt-3 max-w-[26rem] text-sm leading-relaxed text-white/80">
                Choose a treatment and a time. We will call you to confirm.
              </p>
            </div>
            <a
              href="#contact"
              data-book
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-white py-1.5 pl-5 pr-1.5 text-xs font-semibold text-slate-900 shadow-md shadow-black/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-100 active:scale-95 motion-reduce:transform-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Book an Appointment
              <span className="grid h-7 w-7 place-items-center rounded-full bg-[#2BA7C4] text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-rotate-45 motion-reduce:transform-none">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </a>
          </div>
        </Reveal>
      </section>

      <Footer />
      <BookingModal />
    </>
  );
}

"use client";

import SafeImage from "./SafeImage";
import { BlurWords, Reveal, CountUp, ZoomIn } from "./Motion";

const TEXT =
  "We deliver personalized dental treatments with modern technology and gentle care ensuring healthy confident smiles for every patient.";

const STATS = [
  { to: 98, suffix: "%", label: "Satisfaction Rate" },
  { to: 2, suffix: "k+", label: "Smiles Transformed" },
  { to: 4.9, decimals: 1, suffix: "*", label: "Customer Rating" },
];

export default function About() {
  return (
    <section id="about" className="mx-auto w-full max-w-[120rem] px-4 pb-20 pt-10 sm:px-8 sm:pt-16">
      <div className="grid gap-x-10 gap-y-12 md:grid-cols-12 md:gap-y-24">
        {/* Row 1: label + patients, then the statement */}
        <div className="md:col-span-5">
          <Reveal>
            <p className="text-xs font-medium text-slate-500 sm:text-sm">About Us</p>
          </Reveal>
          <Reveal delay={120} className="mt-6 flex gap-2">
            {["/images/Warm Professional Portrait with Greenery.png", "/images/women.png"].map((src) => (
              <div key={src} className="relative h-14 w-12 overflow-hidden rounded-lg bg-slate-300 transition-transform duration-300 hover:-translate-y-1 motion-reduce:transform-none sm:h-16 sm:w-14">
                <ZoomIn><SafeImage src={src} fill sizes="56px" className="object-cover" /></ZoomIn>
              </div>
            ))}
          </Reveal>
        </div>

        <div className="md:col-span-7">
          <BlurWords
            text={TEXT}
            className="max-w-[40ch] text-[clamp(1.35rem,2.8vw,2.25rem)] font-medium leading-[1.25] tracking-tight text-slate-900"
          />
        </div>

        {/* Row 2: stats + photo */}
        <div className="md:col-span-5 md:self-end">
          <Reveal>
            <p className="text-xs font-medium text-slate-500 sm:text-sm">Thousands Trust Us for Smiles</p>
          </Reveal>
          <div className="mt-5 flex flex-wrap gap-x-8 gap-y-5 sm:gap-x-12">
            {STATS.map((s, i) => (
              <Reveal key={s.label} delay={120 + i * 140}>
                <p className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                  <CountUp to={s.to} decimals={s.decimals} suffix={s.suffix} />
                </p>
                <p className="mt-1 text-[0.6875rem] text-slate-500 sm:text-xs">{s.label}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="md:col-span-7 md:flex md:justify-end">
          <Reveal delay={200} className="w-full max-w-[22rem]">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-300">
              <ZoomIn><SafeImage src="/images/Smiling Patient in Modern Dental Clinic.png" fill sizes="(min-width: 640px) 352px, 100vw" className="object-cover" /></ZoomIn>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
import SafeImage from "./SafeImage";
import { Reveal, CountUp, SegmentBar, ZoomIn } from "./Motion";
import { ArrowRight, Star } from "./Icons";

const TAG =
    "inline-block rounded-md border border-slate-300 bg-white px-2 py-1 text-[0.625rem] font-medium text-slate-600";

export default function Treatment() {
    return (
        <section id="services" className="mx-auto w-full max-w-[120rem] scroll-mt-4 px-4 py-16 sm:px-8 sm:py-24">
            <div className="grid gap-12 md:grid-cols-12 md:gap-8">
                {/* Left: heading + doctor card */}
                <div className="flex flex-col justify-between gap-12 md:col-span-5">
                    <div>
                        <Reveal>
                            <span className={TAG}>Feature Treatment</span>
                        </Reveal>
                        <Reveal delay={100}>
                            <h2 className="mt-5 text-[clamp(1.6rem,3vw,2.6rem)] font-medium leading-[1.15] tracking-tight text-slate-900">
                                Advanced Dental Care for a Healthier Smile
                            </h2>
                        </Reveal>
                        <Reveal delay={200}>
                            <p className="mt-4 max-w-[26rem] text-sm leading-relaxed text-slate-600">
                                Join hundreds of patients achieving healthier, brighter smiles through expert dental care and
                                personalized treatments.
                            </p>
                        </Reveal>
                    </div>

                    <Reveal delay={150}>
                        <div id="book" className="flex scroll-mt-4 flex-col gap-4 min-[480px]:flex-row sm:gap-5">
                            <div className="relative aspect-[1199/1312] w-full max-w-[16rem] shrink-0 overflow-hidden rounded-2xl bg-gradient-to-b from-slate-200 to-slate-400 min-[480px]:w-44 sm:w-56 md:w-[42%] md:max-w-none lg:w-56">
                                <ZoomIn><SafeImage src="/images/Friendly Doctor Telemedicine Call.png" fill sizes="(min-width: 640px) 224px, 176px" className="object-cover" /></ZoomIn>

                            </div>

                            <div className="flex min-w-0 flex-col justify-between gap-4">
                                <div>
                                    <p className="text-base font-semibold text-slate-900">Dr. Daniel Carter</p>
                                    <p className="text-xs text-slate-500">Lead Dental Specialist</p>
                                    <p className="mt-2 flex items-center gap-1 text-xs text-slate-600">
                                        <Star className="h-3 w-3 text-amber-400" /> 4.9 (45+ reviews)
                                    </p>
                                </div>
                                <p className="max-w-[16rem] text-xs leading-relaxed text-slate-500">
                                    Join hundreds of patients achieving healthier, brighter smiles through expert dental care and
                                    personalized treatments.
                                </p>
                                <a
                                    href="#contact"
                                    data-book
                                    className="group inline-flex w-fit items-center gap-2 rounded-full bg-[#2BA7C4] px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-[#2BA7C4]/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#2398b3] active:scale-95 motion-reduce:transform-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2BA7C4]"
                                >
                                    Book Appointment
                                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none" />
                                </a>
                            </div>
                        </div>
                    </Reveal>
                </div>

                {/* Right: clinic photo with live stats card */}
                <div className="md:col-span-7 md:flex md:justify-end">
                    <Reveal delay={100} className="w-full max-w-[30rem]">
                        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-gradient-to-br from-slate-200 to-slate-400">
                            <ZoomIn><SafeImage src="/images/Modern Dental Clinic Interior.png" fill sizes="(min-width: 640px) 480px, 100vw" className="object-cover" /></ZoomIn>
                            <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-slate-800/50 p-1.5 backdrop-blur-md">
                                <div className="rounded-xl bg-white/95 p-3 sm:p-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-[0.625rem] leading-tight text-slate-500">Recommended Checkups per Year</p>
                                            <p className="mt-1 text-xl font-semibold text-slate-900">
                                                <CountUp to={2} /> <span className="text-xs font-normal text-slate-500">Visits</span>
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-[0.625rem] leading-tight text-slate-500">Average Treatment Time</p>
                                            <p className="mt-1 text-xl font-semibold text-slate-900">
                                                <CountUp to={40} /> <span className="text-xs font-normal text-slate-500">Mins</span>
                                            </p>
                                        </div>
                                    </div>
                                    <div className="mt-3 flex items-center justify-between text-[0.625rem] text-slate-500">
                                        <span>Today’s Appointment Progress</span>
                                        <span>60%</span>
                                    </div>
                                    <SegmentBar value={60} count={24} className="mt-2" />
                                </div>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
import PageHero from "../components/PageHero";
import SafeImage from "../components/SafeImage";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";
import BookingModal from "../components/BookingModal";

export const metadata = {
    title: "Our Doctors | Dentora",
    description:
        "Meet the Dentora dentists and specialists who provide gentle, natural-looking dental care for the whole family.",
};

// Replace names, roles, experience, bios and photos with your real team.
const DOCTORS = [
    {
        name: "Dr. Sarah Ahmed",
        role: "Lead Dentist",
        years: "15 years",
        bio: "Leads our clinic and focuses on checkups, fillings and long-term preventive care for the whole family.",
        img: "/images/doctor6.png",
    },
    {
        name: "Dr. Rafiq Hasan",
        role: "Orthodontist",
        years: "12 years",
        bio: "Straightens teeth with braces, aligners and retainers, with a plan explained clearly at every stage.",
        img: "/images/doctor3.png",
    },
    {
        name: "Dr. Nadia Karim",
        role: "Pediatric Dentist",
        years: "9 years",
        bio: "Makes first visits easy for children and helps parents build healthy brushing habits early.",
        img: "/images/doctor2.png",
    },
    {
        name: "Dr. Imran Chowdhury",
        role: "Oral Surgeon",
        years: "14 years",
        bio: "Handles extractions and dental implants to replace missing teeth with natural-looking results.",
        img: "/images/doctor5.png",
    },
    {
        name: "Dr. Farhana Rahman",
        role: "Gum Specialist",
        years: "10 years",
        bio: "Treats gum disease and sensitivity so your teeth stay firmly supported and comfortable.",
        img: "/images/doctor4.png",
    },
    {
        name: "Dr. Tanvir Alam",
        role: "Cosmetic Dentist",
        years: "11 years",
        bio: "Designs whitening, veneers and smile makeovers that look like you, only brighter.",
        img: "/images/doctor1.png",
    },
];

function ArrowIcon({ className = "h-4 w-4" }) {
    return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 17 17 7M8 7h9v9" />
        </svg>
    );
}

export default function DoctorsPage() {
    return (
        <main className="min-h-screen bg-[#eef2f6] p-1.5 sm:p-2">
            <PageHero
                active="doctors"
                line1="Meet Our"
                line2="Dental Experts"
                text="Experienced dentists and specialists who listen first, explain clearly and treat every patient with care."
            />

            {/* Doctors grid */}
            <section
                id="doctors"
                className="mx-auto mt-2 w-full max-w-[120rem] rounded-3xl bg-white px-4 py-12 sm:px-6 sm:py-16 lg:rounded-[1.75rem] lg:px-8 lg:py-20"
            >
                <h2 className="max-w-2xl text-3xl font-medium leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                    The team behind your healthy smile
                </h2>
                <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
                    Whatever you need, from a routine checkup to a full smile restoration,
                    there is a specialist here who does it every day.
                </p>

                <ul className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
                    {DOCTORS.map((d) => (
                        <li
                            key={d.name}
                            className="group flex flex-col rounded-3xl bg-[#eef2f6] p-3"
                        >
                            <div className="relative aspect-[4/6] overflow-hidden rounded-2xl bg-slate-200">
                                <SafeImage
                                    src={d.img}
                                    alt={d.name}
                                    fill
                                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transform-none"
                                />
                            </div>

                            <div className="flex flex-1 flex-col px-2.5 pb-2 pt-4">
                                <div className="flex items-start justify-between gap-3">
                                    <div>
                                        <h3 className="text-lg font-medium text-slate-900">{d.name}</h3>
                                        <p className="text-sm text-slate-600">{d.role}</p>
                                    </div>
                                    <span className="shrink-0 rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-700">
                                        {d.years}
                                    </span>
                                </div>

                                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{d.bio}</p>

                                <a
                                    href="#contact"
                                    data-book
                                    className="group/btn mt-5 inline-flex min-h-[44px] items-center justify-between gap-3 self-start rounded-full bg-white py-1.5 pl-5 pr-1.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
                                >
                                    Book an Appointment
                                    <span className="grid h-8 w-8 place-items-center rounded-full bg-[#2D7BFF] text-white transition-transform duration-300 ease-out group-hover/btn:rotate-45 motion-reduce:transition-none">
                                        <ArrowIcon />
                                    </span>
                                </a>
                            </div>
                        </li>
                    ))}
                </ul>
            </section>

            {/* Call to action */}
            <section className="mx-auto mt-2 w-full max-w-[120rem] overflow-hidden rounded-3xl bg-gradient-to-br from-slate-500 to-slate-800 px-4 py-12 text-white sm:px-6 sm:py-16 lg:rounded-[1.75rem] lg:px-8 lg:py-20">
                <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
                    <h2 className="max-w-xl text-3xl font-medium leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                        Not sure which doctor you need?
                    </h2>
                    <div className="max-w-sm">
                        <p className="text-sm leading-relaxed text-white/85">
                            Book a checkup and we will match you with the right specialist
                            for your teeth.
                        </p>
                        <a
                            href="#contact"
                            data-book
                            className="group mt-6 inline-flex min-h-[48px] items-center justify-center gap-4 rounded-full bg-white py-1.5 pl-6 pr-1.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        >
                            <span className="whitespace-nowrap">Book an Appointment</span>
                            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#2D7BFF] text-white transition-transform duration-300 group-hover:rotate-45 motion-reduce:transition-none">
                                <ArrowIcon />
                            </span>
                        </a>
                    </div>
                </div>
            </section>

            <Testimonials />
            <Footer />
            <BookingModal />
        </main>
    );
}
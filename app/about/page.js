import AboutHero from "../components/AboutHero";
import SafeImage from "../components/SafeImage";
import WhyChoose from "../components/WhyChoose";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";
import BookingModal from "../components/BookingModal";

export const metadata = {
    title: "About Us | Dentora",
    description:
        "Learn about Dentora: our story, our values and the dentists who care for your family's smiles.",
};

// Replace these with your real numbers.
const STATS = [
    { value: "15+", label: "Years of experience" },
    { value: "12k+", label: "Happy patients" },
    { value: "20+", label: "Dental specialists" },
    { value: "4.8", label: "Average patient rating" },
];

const VALUES = [
    {
        title: "Gentle by default",
        text: "Every visit is paced for comfort, from a calm waiting room to pain-free techniques, so nervous patients and kids feel at ease.",
    },
    {
        title: "Honest advice",
        text: "We explain what you need, what can wait and what it costs before any treatment starts. No pressure and no surprises.",
    },
    {
        title: "Modern, proven care",
        text: "Digital imaging and up-to-date methods help us give natural-looking results that are built to last.",
    },
];

const TEAM = [
    { name: "Dr. Sarah Ahmed", role: "Lead Dentist", img: "/images/doctor4.png" },
    { name: "Dr. Rafiq Hasan", role: "Orthodontist", img: "/images/doctor3.png" },
    { name: "Dr. Nadia Karim", role: "Pediatric Dentist", img: "/images/doctor6.png" },
    { name: "Dr. Imran Chowdhury", role: "Oral Surgeon", img: "/images/doctor5.png" },
];

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-[#eef2f6] p-1.5 sm:p-2">
            <AboutHero />

            {/* Our story */}
            <section
                id="about"
                className="mx-auto mt-2 w-full max-w-[120rem] rounded-3xl bg-white px-4 py-12 sm:px-6 sm:py-16 lg:rounded-[1.75rem] lg:px-8 lg:py-20"
            >
                <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-slate-200">
                        <SafeImage
                            src="/images/about-us-chair2.jpg"
                            alt="Dentora clinic team with a patient"
                            fill
                            sizes="(min-width: 1024px) 50vw, 100vw"
                            className="object-cover"
                        />
                    </div>

                    <div>
                        <h2 className="text-3xl font-medium leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                            A clinic built around how you actually feel in the chair
                        </h2>
                        <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
                            Dentora started with a simple idea: dental care should be
                            comfortable, clear and close to home. We bring together
                            experienced dentists, gentle techniques and modern equipment to
                            replace missing teeth, protect healthy ones and help every patient
                            smile with confidence.
                        </p>
                        <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
                            From a child&apos;s first checkup to full smile restoration, we
                            treat each person as a long-term patient, not a one-time
                            appointment.
                        </p>
                    </div>
                </div>

                {/* Stats */}
                <dl className="mt-12 grid grid-cols-2 gap-4 sm:mt-16 lg:grid-cols-4">
                    {STATS.map((s) => (
                        <div key={s.label} className="flex flex-col rounded-3xl bg-[#eef2f6] p-5 sm:p-6">
                            <dt className="order-2 mt-1 text-xs text-slate-600 sm:text-sm">{s.label}</dt>
                            <dd className="text-3xl font-medium tracking-tight text-slate-900 sm:text-4xl">{s.value}</dd>
                        </div>
                    ))}
                </dl>
            </section>

            {/* Mission and values */}
            <section className="mx-auto mt-2 w-full max-w-[120rem] overflow-hidden rounded-3xl bg-gradient-to-br from-slate-500 to-slate-800 px-4 py-12 text-white sm:px-6 sm:py-16 lg:rounded-[1.75rem] lg:px-8 lg:py-20">
                <div className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
                    <div>
                        <h2 className="text-3xl font-medium leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                            What we stand for
                        </h2>
                        <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/85">
                            Our mission is to give every family natural-looking, lasting
                            dental care in a place that feels welcoming.
                        </p>
                    </div>

                    <ul className="grid gap-4 md:grid-cols-3">
                        {VALUES.map((v) => (
                            <li
                                key={v.title}
                                className="rounded-3xl border border-white/25 bg-white/15 p-5 backdrop-blur-md sm:p-6"
                            >
                                <h3 className="text-lg font-medium">{v.title}</h3>
                                <p className="mt-3 text-sm leading-relaxed text-white/85">{v.text}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Team */}
            <section
                id="doctors"
                className="mx-auto mt-2 w-full max-w-[120rem] rounded-3xl bg-white px-4 py-12 sm:px-6 sm:py-16 lg:rounded-[1.75rem] lg:px-8 lg:py-20"
            >
                <h2 className="max-w-2xl text-3xl font-medium leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                    Meet the dentists caring for your smile
                </h2>

                <ul className="mt-10 grid grid-cols-2 gap-4 sm:mt-12 lg:grid-cols-4">
                    {TEAM.map((d) => (
                        <li key={d.name}>
                            <div className="relative aspect-[3/5] overflow-hidden rounded-3xl bg-slate-200">
                                <SafeImage
                                    src={d.img}
                                    alt={d.name}
                                    fill
                                    sizes="(min-width: 1024px) 25vw, 50vw"
                                    className="object-cover"
                                />
                            </div>
                            <p className="mt-3 text-sm font-semibold text-slate-900 sm:text-base">{d.name}</p>
                            <p className="text-xs text-slate-600 sm:text-sm">{d.role}</p>
                        </li>
                    ))}
                </ul>
            </section>

            <WhyChoose />
            <Testimonials />
            <Footer />
            <BookingModal />
        </main>
    );
}
import SafeImage from "./SafeImage";
import Avatar from "./Avatar";
import { Reveal, ZoomIn } from "./Motion";
import { ArrowRight, BookIcon } from "./Icons";

// Placeholder posts. Replace with real articles (or load them from the backend later).
const POSTS = [
    {
        tag: "Dental Health",
        image: "/images/Modern Dental Checkup.png",
        author: "Sarah Johnson",
        avatar: "/images/women.png",
        read: "15 Min read",
        date: "March 12, 2026",
        title: "Professional Cleaning vs. Regular Brushing",
    },
    {
        tag: "Dental Health",
        image: "/images/Modern Dental Care and Precision Treatment.png",
        author: "Nataly Birch",
        avatar: "/images/Warm Professional Portrait with Greenery.png",
        read: "10 Min read",
        date: "March 12, 2026",
        title: "Important signs that indicate it’s time to visit dentist",
    },
    {
        tag: "Dental Health",
        image: "/images/chair3.jpg",
        author: "Cody Fisher",
        avatar: "/images/chair3_high_resolution_4x.png",
        read: "8 Min read",
        date: "March 12, 2026",
        title: "Professional Cleaning vs. Regular Brushing",
    },
];

export default function Insights() {
    return (
        <section id="insights" className="mx-auto w-full max-w-[120rem] scroll-mt-4 px-4 py-16 sm:px-8 sm:py-24">
            <div className="grid gap-6 lg:grid-cols-12">
                <Reveal className="lg:col-span-5">
                    <span className="inline-block rounded-md border border-slate-300 bg-white px-2 py-1 text-[0.625rem] font-medium text-slate-600">
                        Our Insights
                    </span>
                </Reveal>
                <Reveal delay={100} className="lg:col-span-7">
                    <h2 className="max-w-[24ch] text-[clamp(1.6rem,3vw,2.6rem)] font-medium leading-[1.15] tracking-tight text-slate-900">
                        Advanced Dental Care Ensures Precision Comfort And Long Lasting Healthy Smiles.
                    </h2>
                </Reveal>
            </div>

            <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {POSTS.map((p, i) => (
                    <li key={i}>
                        <Reveal delay={i * 120}>
                            <article className="group">
                                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-gradient-to-br from-slate-200 to-slate-400">
                                    <ZoomIn><SafeImage src={p.image} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transform-none" /></ZoomIn>
                                    <span className="absolute left-3 top-3 rounded-md bg-white px-2 py-1 text-[0.625rem] font-medium text-slate-700">
                                        {p.tag}
                                    </span>
                                </div>
                                <div className="mt-4 flex items-center gap-2 text-[0.6875rem] text-slate-500">
                                    <Avatar src={p.avatar} name={p.author} className="h-6 w-6" />
                                    <span className="font-medium text-slate-700">{p.author}</span>
                                    <span>{p.read}</span>
                                    <span className="ml-auto">• {p.date}</span>
                                </div>
                                <h3 className="mt-3 max-w-[22ch] text-base font-medium leading-snug text-slate-900">{p.title}</h3>
                                <a
                                    href="#insights"
                                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2BA7C4]"
                                >
                                    <BookIcon /> Learn More
                                </a>
                            </article>
                        </Reveal>
                    </li>
                ))}
            </ul>

            <Reveal className="mt-12 flex justify-center">
                <a
                    href="#insights"
                    className="group inline-flex items-center gap-2 rounded-full bg-[#2BA7C4] py-1.5 pl-5 pr-1.5 text-xs font-semibold text-white shadow-md shadow-[#2BA7C4]/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#2398b3] active:scale-95 motion-reduce:transform-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2BA7C4]"
                >
                    Read More Blog
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-white text-[#2BA7C4] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-rotate-45 motion-reduce:transform-none">
                        <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                </a>
            </Reveal>
        </section>
    );
}
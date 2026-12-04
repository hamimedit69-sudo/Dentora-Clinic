import { Reveal } from "./Motion";

const ITEMS = [
    "Smile Assessment",
    "Care Planning",
    "Treatment Process",
    "Dental Maintenance",
];

export default function ServiceStrip() {
    return (
        <ul
            id="services"
            className="mx-auto grid w-full max-w-[120rem] grid-cols-2 gap-y-3 px-4 py-5 text-center text-xs font-medium text-slate-600 sm:grid-cols-4 sm:px-8 sm:text-sm"
        >
            {ITEMS.map((item, i) => (
                <li key={item}>
                    <Reveal delay={i * 100}>{item}</Reveal>
                </li>
            ))}
        </ul>
    );
}
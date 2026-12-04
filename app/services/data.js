// Service names must match SERVICES in lib/clinic-config.js so the booking
// dialog can pre-select the right treatment. Edit the wording freely.
export const SERVICES = [
  {
    id: "dental-checkup",
    name: "Dental Checkup",
    tag: "Preventive care",
    image: "/images/Modern Dental Checkup.png",
    summary:
      "A full look at your teeth, gums and bite, so small problems are found before they start to hurt.",
    goodFor: "Regular six-monthly visits, new patients, and anyone who has not been in for a while.",
    happens:
      "We examine your mouth, take X-rays if they are needed, and talk through what we find and what to do next.",
  },
  {
    id: "teeth-cleaning",
    name: "Teeth Cleaning",
    tag: "Preventive care",
    image: "/images/Gemini_Generated_Image_xud1ycxud1ycxud1.jpg",
    summary:
      "Removes the plaque and hardened tartar that brushing at home cannot reach, and leaves your teeth polished.",
    goodFor: "Fresher breath, stained teeth, and keeping your gums healthy between checkups.",
    happens:
      "Gentle scaling and polishing, followed by brushing and flossing tips that suit your mouth.",
  },
  {
    id: "tooth-filling",
    name: "Tooth Filling",
    tag: "Restorative care",
    image: "/images/Modern Dental Care and Precision Treatment.png",
    summary:
      "Repairs a cavity or a small chip so the tooth works and looks natural again.",
    goodFor: "Sensitivity to hot or cold, a visible hole in a tooth, or a cavity found at a checkup.",
    happens:
      "We numb the area, clean out the decay, fill the tooth in a matching shade, and check that your bite feels right.",
  },
  {
    id: "gum-treatment",
    name: "Gum Treatment",
    tag: "Gum health",
    image: "/images/Gemini_Generated_Image_bhmnsqbhmnsqbhmn.jpg",
    summary:
      "Care for gums that bleed, swell or pull back, starting with finding out what is causing it.",
    goodFor: "Bleeding when you brush, ongoing bad breath, or gums that look red or swollen.",
    happens:
      "We check the health of your gums, clean below the gumline where needed, and agree a follow-up plan with you.",
  },
  {
    id: "retainers",
    name: "Retainers",
    tag: "Orthodontic aftercare",
    image: "/images/Smiling Patient in Modern Dental Clinic.png",
    summary:
      "Custom retainers hold your teeth in place after braces or aligners, so your new smile stays that way.",
    goodFor: "Anyone who has finished orthodontic treatment, or whose teeth have started to shift.",
    happens:
      "We take a scan or impression, fit your retainer when it is ready, and show you how to wear and clean it.",
  },
];

export const STEPS = [
  { title: "Choose a time", text: "Pick a treatment and a free slot in the booking form." },
  { title: "We call to confirm", text: "Our team phones you to confirm your visit." },
  { title: "See your dentist", text: "Your treatment is explained before it starts." },
  { title: "Keep it healthy", text: "We agree your next visit and share care tips for home." },
];

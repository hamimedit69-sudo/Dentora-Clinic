import About from "./components/About";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Insights from "./components/Insights";
import ServiceStrip from "./components/ServiceStripe";
import Testimonials from "./components/Testimonials";
import Treatment from "./components/Treatment";
import WhyChoose from "./components/WhyChoose";
import BookingModal from "./components/BookingModal";


export default function Page() {
  return (
    <main className="min-h-screen bg-[#eef2f6] p-1.5 sm:p-2">
      <Hero />
      <ServiceStrip />
      <About />
      <Treatment />
      <WhyChoose />
      <Testimonials />
      <Insights />
      <Footer />
      <BookingModal />
    </main>
  );
}
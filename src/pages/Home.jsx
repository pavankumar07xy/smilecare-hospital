import Hero from "../components/Hero";
import Departments from "../components/Departments";
import WhyChooseUs from "../components/WhyChooseUs";
import Treatments from "../components/Treatments";
import Appointment from "../components/Appointment";
import Testimonials from "../components/Testimonials";
import Facilities from "../components/Facilities";
import Gallery from "../components/Gallery";
import MobileHomeActions from "../components/MobileHomeActions";

export default function Home() {
  return (
    <main>
      <Hero />
      <MobileHomeActions />
      <WhyChooseUs />
      <Departments />
      <Treatments />
      <Facilities />
      <Gallery />
      <Appointment />
      <Testimonials />
    </main>
  );
}

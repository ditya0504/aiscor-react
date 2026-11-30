import Hero from '../components/Hero.jsx';
import TechnologySection from '../components/TechnologySection.jsx';
import Services from '../components/Services.jsx';
import Statistics from '../components/Statistics.jsx';
import Projects from '../components/Projects.jsx';
import Process from '../components/Process.jsx';
import WhyChooseUs from '../components/WhyChooseUs.jsx';
import Testimonials from '../components/Testimonials.jsx';
import Industries from '../components/Industries.jsx';
import ClientLogos from '../components/ClientLogos.jsx';
import ContactCTA from '../components/ContactCTA.jsx';

export default function Home() {
  return (
    <>
      <Hero />
      <TechnologySection />
      <Services />
      <Statistics />
      <Projects />
      <Process />
      <WhyChooseUs />
      <Testimonials />
      <Industries />
      <ClientLogos />
      <ContactCTA />
    </>
  );
}

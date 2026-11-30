import PageHero from '../components/PageHero.jsx';
import Services from '../components/Services.jsx';
import Process from '../components/Process.jsx';
import ContactCTA from '../components/ContactCTA.jsx';

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="SERVICES"
        title="What AISCOR"
        accent="Build"
        text="Off-the-shelf software rarely fits how your business actually runs. We design and develop solutions around your goals."
      />
      <Services heading={false} />
      <Process />
      <ContactCTA />
    </>
  );
}

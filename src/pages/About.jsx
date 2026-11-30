import PageHero from '../components/PageHero.jsx';
import Statistics from '../components/Statistics.jsx';
import WhyChooseUs from '../components/WhyChooseUs.jsx';
import Industries from '../components/Industries.jsx';
import ContactCTA from '../components/ContactCTA.jsx';

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="COMPANY"
        title="Your software &amp; digital"
        accent="partner"
        text="AISCOR partners with startups, small and medium-sized businesses, and enterprises to build websites, applications and custom software, and to grow their digital presence."
      />
      <Statistics />
      <WhyChooseUs />
      <Industries />
      <ContactCTA />
    </>
  );
}

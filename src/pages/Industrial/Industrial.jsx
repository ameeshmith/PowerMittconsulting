import SEO from '../../components/SEO/SEO';
import Hero from '../../components/Hero/Hero';
import CTABanner from '../../components/CTABanner/CTABanner';
import IndustryStory from '../../components/IndustryStory/IndustryStory';
import '../IndustryDetail.css';

export default function Industrial() {
  return (
    <main>
      <SEO title="Industrial Infrastructure Engineering | PowerMitt Consulting" description="Electrical infrastructure engineering for manufacturing, water treatment, heavy industry, and critical infrastructure — delivering reliable, efficient power systems." path="/industries/industrial" image="/assets/images/industrial-bg.jpg" />
      <Hero variant="industry" bgImage="/assets/images/industrial-infra-hero.jpg" label="Industries / Industrial Infrastructure" title="Industrial Infrastructure" subtitle="Electrical infrastructure engineering for manufacturing, water treatment, heavy industry, and critical infrastructure projects, focused on reliability, efficiency, and modernisation." />

      <IndustryStory
        slug="/industries/industrial"
        heading="Electrical Infrastructure for Industry"
        paragraphs={[
          'Industrial infrastructure projects, from manufacturing facilities and water treatment plants to heavy industrial operations, require reliable, well-designed electrical power systems. As operational demands increase and sustainability requirements tighten, many facilities face the dual challenge of modernising ageing infrastructure while improving energy efficiency.',
          'PowerMitt provides electrical infrastructure engineering for industrial clients, supporting projects ranging from new-build facility design through to infrastructure upgrades, capacity augmentation, and energy efficiency improvements.',
        ]}
        listTitle="Industrial Sectors"
        items={[
          { label: 'Manufacturing facilities', icon: 'Factory' },
          { label: 'Water & wastewater treatment', icon: 'Gauge' },
          { label: 'Heavy industrial operations', icon: 'Settings' },
          { label: 'Critical infrastructure', icon: 'Shield' },
          { label: 'Food & beverage processing', icon: 'Building2' },
          { label: 'Port and logistics infrastructure', icon: 'HardHat' },
        ]}
        projectIds={['ccs-electrical-infrastructure']}
      />

      <CTABanner title="Have an Industrial Project?" subtitle="Talk to us about your infrastructure engineering requirements." />
    </main>
  );
}


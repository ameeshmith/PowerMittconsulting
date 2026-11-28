import SEO from '../../components/SEO/SEO';
import Hero from '../../components/Hero/Hero';
import CTABanner from '../../components/CTABanner/CTABanner';
import IndustryStory from '../../components/IndustryStory/IndustryStory';
import '../IndustryDetail.css';

export default function EnergyUtilities() {
  return (
    <main>
      <SEO title="Energy & Utilities Engineering | PowerMitt Consulting" description="Engineering for renewable generation, battery storage, grid connections, transmission, distribution, and utility infrastructure supporting the energy transition." path="/industries/energy-utilities" image="/assets/images/renewable-bess-bg.jpg" />
      <Hero
        variant="industry"
        bgImage="/assets/images/energy-utilities-hero.jpg"
        label="Industries / Utility & Power Industry"
        title="Utility & Power Industry"
        subtitle="Decades of leadership across utility, power generation, transmission, distribution, grid management, and renewable integration: concept to commissioning."
      />

      <IndustryStory
        slug="/industries/energy-utilities"
        heading="Utility & Power Industry Experience"
        paragraphs={[
          "PowerMitt's leadership team combines several decades of experience across utility, power generation, transmission, distribution, industrial, grid management and renewable energy sectors.",
          'The PowerMitt team has successfully supported utility operators, energy developers, mining companies and industrial clients in developing robust and reliable power systems that comply with regulatory and network requirements.',
          <>
            <strong>Concept to Commissioning:</strong> Our end-to-end delivery experience spans conventional power generation, renewable energy projects, battery energy storage systems (BESS), microgrids, industrial power systems and large-scale grid-connected infrastructure.
          </>,
        ]}
        listTitle="Concept to Commissioning"
        items={[
          { label: 'Conventional Power Generation', icon: 'Flame' },
          { label: 'Utility-Scale Renewables (Solar & Wind)', icon: 'Sun' },
          { label: 'Battery Energy Storage Systems (BESS)', icon: 'Battery' },
          { label: 'Microgrids & Islanded Networks', icon: 'Cpu' },
          { label: 'Transmission & Distribution Grids', icon: 'Cable' },
          { label: 'AEMO / WEM Grid Compliance', icon: 'Shield' },
          { label: 'EPC Support & Optimised Solutions', icon: 'Settings' },
        ]}
        projectIds={['green-power-import-hvdc', 'dynamic-power-modelling-digital-twins']}
      />

      <CTABanner title="Have an Energy Project?" subtitle="Talk to us about your grid connection or renewable energy requirements." variant="teal" />
    </main>
  );
}


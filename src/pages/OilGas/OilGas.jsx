import SEO from '../../components/SEO/SEO';
import Hero from '../../components/Hero/Hero';
import CTABanner from '../../components/CTABanner/CTABanner';
import IndustryStory from '../../components/IndustryStory/IndustryStory';
import '../IndustryDetail.css';

export default function OilGas() {
  return (
    <main>
      <SEO title="Oil & Gas Engineering | PowerMitt Consulting" description="Electrical engineering for offshore facilities, LNG plants, processing facilities, and brownfield modifications in complex and hazardous industrial environments." path="/industries/oil-gas" image="/assets/images/oil-rig-bg.jpg" />
      <Hero
        variant="industry"
        bgImage="/assets/images/oil-rig-bg.jpg"
        label="Industries / Offshore Oil & Gas"
        title="Offshore Oil & Gas"
        subtitle="Practical offshore electrical engineering experience gained through support of major offshore developments and modifications in Australia and internationally, delivering robust, fit-for-purpose solutions."
      />

      <IndustryStory
        slug="/industries/oil-gas"
        heading="Practical Offshore Electrical Engineering"
        paragraphs={[
          'PowerMitt Consulting brings practical offshore electrical engineering experience gained through support of major offshore developments and modifications in Australia and internationally.',
          'PowerMitt understands the technical, operational and safety challenges associated with offshore facilities and delivers practical fit-for-purpose solutions that align with project objectives and operational requirements.',
          'Recent experience includes engineering support associated with offshore developments including power system integration studies, electrical infrastructure assessments, switchgear and transformer evaluations, utility system optimisation, renewable integration concepts and decarbonisation opportunities.',
        ]}
        listTitle="Offshore Specialisations"
        items={[
          { label: 'Normal Unattended Facilities (NUF)', icon: 'CircuitBoard' },
          { label: 'Offshore processing & utilities', icon: 'Factory' },
          { label: 'Brownfield life extension', icon: 'Wrench' },
          { label: 'Gas compression drives & export', icon: 'Settings' },
          { label: 'Power generation & distribution', icon: 'Zap' },
          { label: 'RAM improvement initiatives', icon: 'Shield' },
          { label: 'Decarbonisation & renewables', icon: 'Leaf' },
        ]}
        projectIds={['offshore-electrification-bess']}
      />

      <CTABanner title="Have an Oil & Gas Project?" subtitle="Talk to us about your electrical engineering requirements." />
    </main>
  );
}


import SEO from '../../components/SEO/SEO';
import Hero from '../../components/Hero/Hero';
import CTABanner from '../../components/CTABanner/CTABanner';
import IndustryStory from '../../components/IndustryStory/IndustryStory';
import '../IndustryDetail.css';

export default function MiningResources() {
  return (
    <main>
      <SEO title="Mining & Resources Engineering | PowerMitt Consulting" description="Power system engineering for surface and underground mining, mineral processing, remote infrastructure electrification, and mining electrical systems." path="/industries/mining-resources" image="/assets/images/mining-bg.jpg" />
      <Hero
        variant="industry"
        bgImage="/assets/images/mining-bg.jpg"
        label="Industries / Mining & Resources"
        title="Mining & Resources"
        subtitle="Specialist electrical and infrastructure engineering for greenfield developments and brownfield expansion projects, proven technical leadership supporting major iron ore operations."
      />

      <IndustryStory
        slug="/industries/mining-resources"
        heading="Specialist Electrical & Infrastructure Engineering"
        paragraphs={[
          'PowerMitt provides specialist electrical and infrastructure engineering services to the mining and resources sector, supporting both greenfield developments and brownfield expansion projects.',
          'Our team has extensive experience supporting major mining clients, including technical advisory, design management, engineering coordination and project delivery support. This includes engineering support for large-scale mining developments, infrastructure upgrades, brownfield modifications, operational improvement projects and stakeholder management activities.',
          <>
            <strong>Major Iron Ore Track Record:</strong> Through recent consulting engagements supporting major iron ore operations, our team has delivered design management, technical assurance and engineering coordination services across multiple electrical infrastructure projects, ensuring safe, reliable and efficient project outcomes.
          </>,
        ]}
        listTitle="Mining Sectors"
        items={[
          { label: 'Major Iron Ore Operations', icon: 'HardHat' },
          { label: 'Surface Mining Developments', icon: 'Building2' },
          { label: 'Underground Mining Systems', icon: 'Cable' },
          { label: 'Mineral Processing Plants', icon: 'Factory' },
          { label: 'Mine Site Electrification', icon: 'Zap' },
          { label: 'HV Submissions & Audits', icon: 'Shield' },
          { label: 'Substations & Switchyards', icon: 'CircuitBoard' },
        ]}
        projectIds={['mining-infrastructure-waio', 'underground-mine-dewatering-nickel']}
      />

      <CTABanner title="Have a Mining Project?" subtitle="Talk to us about your mining electrical engineering requirements." />
    </main>
  );
}


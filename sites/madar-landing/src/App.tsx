import { useState } from 'react';
import { APP_COPY, type TargetKey } from '@/content/site';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/hero/Hero';
import { FeaturesSection } from '@/components/sections/FeaturesSection';
import { FieldOverview } from '@/components/sections/FieldOverview';
import { PricingSection } from '@/components/sections/PricingSection';

export default function App() {
  // Active celestial target — shared so gallery cards can jump straight to a
  // matching tab in the targets section.
  const [target, setTarget] = useState<TargetKey>('kepler');

  return (
    <>
      <a className="skip-link" href="#main">
        {APP_COPY.skipLink}
      </a>

      <Header />

      <main id="main" tabIndex={-1}>
        <Hero />
        <div className="sections">
          <FeaturesSection onSelectTarget={setTarget} />
          <FieldOverview target={target} onTargetChange={setTarget} />
          <PricingSection />
        </div>
      </main>

      <div className="foot-band">
        <div className="wrap">
          <Footer />
        </div>
      </div>
    </>
  );
}

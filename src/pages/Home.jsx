import React from 'react';
import { PageTransition } from '../components/PageTransition';
import { Hero } from '../components/Hero';
import { ArtistSetup } from '../components/ArtistSetup';
import { WhoIsKior } from '../components/WhoIsKior';
import { LatestRelease } from '../components/LatestRelease';
import { FourEPJourney } from '../components/FourEPJourney';
import { ConnectSection } from '../components/ConnectSection';

export function Home() {
  return (
    <PageTransition>
      <main>
        <Hero />
        <ArtistSetup />
        <WhoIsKior />
        <LatestRelease />
        <FourEPJourney />
        <ConnectSection />
      </main>
    </PageTransition>
  );
}

export default Home;

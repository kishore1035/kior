import React from 'react';
import { PageTransition } from '../components/PageTransition';
import { FourEPJourney } from '../components/FourEPJourney';

export function Chapters() {
  return (
    <PageTransition>
      <div style={{ paddingTop: 'var(--nav-h)', paddingBottom: '6rem' }}>
        <FourEPJourney />
      </div>
    </PageTransition>
  );
}

export default Chapters;

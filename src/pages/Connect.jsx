import React from 'react';
import { PageTransition } from '../components/PageTransition';
import { ConnectSection } from '../components/ConnectSection';

export function Connect() {
  return (
    <PageTransition>
      <div style={{ paddingTop: 'var(--nav-h)', paddingBottom: '6rem' }}>
        <ConnectSection />
      </div>
    </PageTransition>
  );
}

export default Connect;

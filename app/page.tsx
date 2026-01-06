
'use client';

import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Problem from '../components/Problem';
import Solution from '../components/Solution';
import HowItWorks from '../components/HowItWorks';
import Scale from '../components/Scale';
import Impact from '../components/Impact';
import TargetAudience from '../components/TargetAudience';
import CTA from '../components/CTA';
import Footer from '../components/Footer';

export default function Page() {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Navbar />
      <main className="flex-grow">
        <section id="hero">
          <Hero />
        </section>
        <section id="problem" className="bg-white">
          <Problem />
        </section>
        <section id="solution">
          <Solution />
        </section>
        <section id="how-it-works" className="bg-white">
          <HowItWorks />
        </section>
        <section id="scale">
          <Scale />
        </section>
        <section id="impact">
          <Impact />
        </section>
        <section id="for-who" className="bg-white">
          <TargetAudience />
        </section>
        <section id="cta">
          <CTA />
        </section>
      </main>
      <Footer />
    </div>
  );
}

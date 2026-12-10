import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Solution from './components/Solution';
import HowItWorks from './components/HowItWorks';
import Scale from './components/Scale';
import Impact from './components/Impact';
import TargetAudience from './components/TargetAudience';
import CTA from './components/CTA';
import Footer from './components/Footer';
import DemoPage from './pages/DemoPage';
import SegmentPage from './pages/SegmentPage';
import { linkClick, usePath } from './lib/router';
import { segmentBySlug } from './lib/segments';

const Home: React.FC = () => {
  // Arriving from another page via /#section: scroll to it once rendered.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
  }, []);

  return (
    <>
      <section id="hero"><Hero /></section>
      <section id="problem"><Problem /></section>
      <section id="solution"><Solution /></section>
      <section id="how-it-works"><HowItWorks /></section>
      <section id="scale"><Scale /></section>
      <section id="impact"><Impact /></section>
      <section id="for-who"><TargetAudience /></section>
      <section id="cta"><CTA /></section>
    </>
  );
};

const NotFound: React.FC = () => (
  <section className="pt-40 pb-24 text-center container-x">
    <h1 className="section-title mb-6">Page not found</h1>
    <a href="/" onClick={linkClick} className="btn-primary">Back to home</a>
  </section>
);

const App: React.FC = () => {
  const path = usePath().replace(/\/+$/, '') || '/';

  let page: React.ReactNode;
  if (path === '/') page = <Home />;
  else if (path === '/demo') page = <DemoPage />;
  else if (path.startsWith('/solutions/')) {
    const segment = segmentBySlug(path.slice('/solutions/'.length));
    page = segment ? <SegmentPage key={segment.id} segment={segment} /> : <NotFound />;
  } else page = <NotFound />;

  useEffect(() => {
    const titles: Record<string, string> = { '/demo': 'Request a Demo | Licensed' };
    const seg = path.startsWith('/solutions/') ? segmentBySlug(path.slice(11)) : undefined;
    document.title = seg ? `${seg.name} | Licensed` : titles[path] || 'Licensed | Global Digital Licensing Infrastructure';
  }, [path]);

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-bg text-fg">
      <Navbar />
      <main className="flex-grow">{page}</main>
      <Footer />
    </div>
  );
};

export default App;

import React from 'react';
import { ArrowRight, CheckCircle2, XCircle } from 'lucide-react';
import { Segment, SEGMENTS } from '../lib/segments';
import { linkClick } from '../lib/router';

const SIGNUP = 'https://licensed-app-woad.vercel.app/#/signup';

const SegmentPage: React.FC<{ segment: Segment }> = ({ segment }) => {
  const Icon = segment.icon;
  const others = SEGMENTS.filter((s) => s.id !== segment.id);

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div className="container-x grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <a href="/#for-who" onClick={linkClick} className="text-sm font-medium text-muted hover:text-fg">
              ← All solutions
            </a>
            <div className="flex items-center gap-3 mt-6 mb-5">
              <div className="icon-tile"><Icon className="w-5 h-5" /></div>
              <p className="eyebrow !mb-0">{segment.name}</p>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-fg mb-6">{segment.headline}</h1>
            <p className="text-lg text-muted leading-relaxed mb-8">{segment.intro}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              {segment.id === 'government' ? (
                <a href={`/demo?segment=${segment.id}`} onClick={linkClick} className="btn-primary">Request a Demo</a>
              ) : (
                <a href={SIGNUP} target="_blank" rel="noopener noreferrer" className="btn-primary">Get Started</a>
              )}
              <a
                href={segment.id === 'government' ? SIGNUP : `/demo?segment=${segment.id}`}
                onClick={segment.id === 'government' ? undefined : linkClick}
                target={segment.id === 'government' ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                {segment.id === 'government' ? 'Create an account' : 'Request a Demo'}
              </a>
            </div>
          </div>
          <div className="card overflow-hidden aspect-[4/3]">
            <img src={segment.img} alt={segment.name} className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* Problems */}
      <section className="section bg-surface-2/60 border-y border-border">
        <div className="container-x max-w-4xl">
          <h2 className="section-title mb-8 text-center">What gets in the way today</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {segment.problems.map((p) => (
              <div key={p} className="card p-5 flex gap-3">
                <XCircle className="w-5 h-5 text-danger shrink-0 mt-0.5" />
                <p className="text-fg text-sm leading-relaxed">{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section">
        <div className="container-x">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="eyebrow">How Licensed helps</p>
            <h2 className="section-title">Built for {segment.name.toLowerCase()}</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {segment.benefits.map((b) => (
              <div key={b.title} className="card p-6">
                <CheckCircle2 className="w-6 h-6 text-success mb-4" />
                <h3 className="text-lg font-semibold text-fg mb-2">{b.title}</h3>
                <p className="text-muted leading-relaxed">{b.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="section pt-0">
        <div className="container-x max-w-3xl">
          <div className="card p-8 sm:p-10">
            <h2 className="text-2xl font-semibold tracking-tight text-fg mb-6">Getting started</h2>
            <ol className="space-y-4">
              {segment.steps.map((step, i) => (
                <li key={step} className="flex items-center gap-4">
                  <span className="w-8 h-8 rounded-full bg-primary/10 text-primary font-semibold text-sm flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <span className="text-fg">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Other segments */}
      <section className="section pt-0">
        <div className="container-x">
          <h2 className="text-xl font-semibold text-fg mb-6">Other solutions</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {others.map((s) => {
              const OIcon = s.icon;
              return (
                <a key={s.id} href={`/solutions/${s.slug}`} onClick={linkClick} className="card p-5 flex items-center gap-4 hover:bg-surface-2 transition-colors">
                  <div className="icon-tile"><OIcon className="w-5 h-5" /></div>
                  <span className="font-medium text-fg flex-1">{s.name}</span>
                  <ArrowRight className="w-4 h-4 text-muted" />
                </a>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

export default SegmentPage;

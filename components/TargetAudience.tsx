import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SEGMENTS } from '../lib/segments';
import { linkClick } from '../lib/router';

const TargetAudience: React.FC = () => {

  return (
    <div className="section">
      <div className="container-x">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="eyebrow">Who it's for</p>
          <h2 className="section-title mb-6">
            One record, <br className="hidden sm:block" />
            <span className="text-primary">shared by everyone who needs it.</span>
          </h2>
          <p className="section-lead">
            Authorities issue and renew, license holders stay current, and operators and inspectors verify, all from the
            same trusted record.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {SEGMENTS.map(({ name, desc, img, imgPosition, icon: Icon, slug }) => (
            <div key={name} className="card overflow-hidden flex flex-col group">
              <div className="aspect-[16/10] overflow-hidden bg-surface-2">
                <img
                  src={img.replace('w=1600', 'w=800')}
                  style={{ objectPosition: imgPosition }}
                  alt={name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="icon-tile mb-5">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-semibold text-fg mb-2">{name}</h3>
                <p className="text-muted leading-relaxed">{desc}</p>
                <div className="mt-auto pt-6">
                  <a
                    href={`/solutions/${slug}`}
                    onClick={linkClick}
                    className="inline-flex items-center gap-2 text-primary font-medium text-sm rounded-lg hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TargetAudience;

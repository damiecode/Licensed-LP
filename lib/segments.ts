import { Plane, Shield, Building, LucideIcon } from 'lucide-react';

// ids match the `segment` values accepted by the demo_requests table.
export type SegmentId = 'government' | 'professional' | 'other';

export interface Segment {
  id: SegmentId;
  slug: string;
  name: string;
  desc: string;
  img: string;
  /** CSS object-position so the subject stays in frame when cropped. */
  imgPosition: string;
  icon: LucideIcon;
  headline: string;
  intro: string;
  problems: string[];
  benefits: { title: string; body: string }[];
  steps: string[];
  primaryCta: 'demo' | 'signup';
}

const unsplash = (id: string, w = 1600) => `https://images.unsplash.com/${id}?auto=format&fit=crop&q=80&w=${w}`;

export const SEGMENTS: Segment[] = [
  {
    id: 'government',
    slug: 'aviation-authorities',
    name: 'Civil Aviation Authorities',
    desc: 'Issue and renew pilot, air traffic controller and engineer licenses online, with every decision recorded and every certificate verifiable.',
    img: unsplash('photo-1773358939352-98d83f945d6d'),
    imgPosition: 'center 35%',
    icon: Shield,
    headline: 'Take personnel licensing off paper, without losing control.',
    intro:
      'Licensing teams still process many applications and renewals by hand: paper forms, document checks and printed certificates. Licensed moves that work online while your officers keep the final say on every approval.',
    problems: [
      'Backlogs from paper applications, renewals and in-person visits',
      'No quick way for inspectors to confirm a license is genuine and current',
      'Fees collected through channels that are slow to reconcile',
    ],
    benefits: [
      { title: 'One review queue', body: 'Applications and renewals arrive online with documents attached, ready for an officer to approve or query.' },
      { title: 'Verifiable licenses', body: 'Each license can be checked against your registry by scanning its QR code, so forgeries stand out.' },
      { title: 'Payments that reconcile', body: 'License and renewal fees are paid online, each tied to the application it belongs to.' },
    ],
    steps: ['Book a demo with our team', 'Map your license types, ratings and approval steps', 'Pilot with one license category, then expand'],
    primaryCta: 'demo',
  },
  {
    id: 'professional',
    slug: 'license-holders',
    name: 'Pilots, Controllers & Engineers',
    desc: 'Keep your licenses, ratings and medical certificate in one place, renew online and prove you are current in seconds.',
    img: unsplash('photo-1564830768155-09b9c0e759d0'),
    imgPosition: 'center 30%',
    icon: Plane,
    headline: 'Stay current without the paperwork.',
    intro:
      'Pilots, air traffic controllers and aircraft maintenance engineers renew licenses, ratings and medicals on fixed cycles. Licensed keeps everything in one record, reminds you before anything expires and lets you renew online.',
    problems: [
      'Tracking several expiry dates for licenses, ratings and medicals',
      'Paper forms and office visits for every renewal',
      'Re-sending copies of certificates to every new employer',
    ],
    benefits: [
      { title: 'Everything in one record', body: 'Your licenses, ratings, endorsements and medical certificate together, with their expiry dates.' },
      { title: 'Renew online', body: 'Submit renewals and pay fees online, then follow the status until it is approved.' },
      { title: 'Prove it instantly', body: 'Employers and inspectors scan your license to confirm it is genuine and valid.' },
    ],
    steps: ['Create your account', 'Add your licenses and upload supporting documents', 'Renew online when your reminder arrives'],
    primaryCta: 'signup',
  },
  {
    id: 'other',
    slug: 'other-regulators',
    name: 'Other Regulated Professions',
    desc: 'The same licensing workflow suits any regulator whose professionals renew on a cycle, from maritime crews to healthcare and engineering.',
    img: unsplash('photo-1485310818226-f01c4269687f'),
    imgPosition: 'center 25%',
    icon: Building,
    headline: 'Built for aviation, ready for other regulators.',
    intro:
      'Any profession where people must hold a valid license and renew it on a schedule has the same needs as aviation. Licensed lets you define your own license types, requirements and validity periods.',
    problems: [
      'Licensing processes built around paper and office visits',
      'Registers that are hard for the public or employers to check',
      'Renewals that rely on people remembering their own dates',
    ],
    benefits: [
      { title: 'Your license types', body: 'Configure the licenses you issue, the documents each needs and how long they stay valid.' },
      { title: 'Online from day one', body: 'Applications, renewals and fees handled online, with a clear queue for your officers.' },
      { title: 'A register people trust', body: 'Every license can be verified on the spot, so employers and the public can check status themselves.' },
    ],
    steps: ['Tell us about your licensing process', 'Configure your license types and rules', 'Launch with one profession, then expand'],
    primaryCta: 'demo',
  },
];

export const segmentBySlug = (slug: string) => SEGMENTS.find((s) => s.slug === slug);

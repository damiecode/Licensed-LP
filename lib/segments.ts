import { Building, Users, Shield, LucideIcon } from 'lucide-react';

export type SegmentId = 'sme' | 'professional' | 'government';

export interface Segment {
  id: SegmentId;
  slug: string;
  name: string;
  desc: string;
  img: string;
  icon: LucideIcon;
  headline: string;
  intro: string;
  problems: string[];
  benefits: { title: string; body: string }[];
  steps: string[];
}

export const SEGMENTS: Segment[] = [
  {
    id: 'sme',
    slug: 'businesses',
    name: 'SMEs & Corporate',
    desc: 'Simplify industrial permits, trade licenses, and safety certifications. We remove the bureaucratic friction so you can focus on sustainable growth.',
    img: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1600',
    icon: Building,
    headline: 'Every business license, in one place.',
    intro:
      'Trade licenses, industrial permits and safety certificates usually live in different offices, inboxes and filing cabinets. Licensed brings them into one dashboard so you always know what you hold, what it costs and when it renews.',
    problems: [
      'Renewal deadlines tracked in spreadsheets or not at all',
      'Repeated trips to agency offices to submit paper forms',
      'No single record to show customers, banks or inspectors',
    ],
    benefits: [
      { title: 'Apply and renew online', body: 'Submit applications and renewals digitally, with payment handled in the same flow.' },
      { title: 'Never miss a renewal', body: 'See every license and its expiry date at a glance, with reminders before anything lapses.' },
      { title: 'Share proof instantly', body: 'Give partners and inspectors a verifiable digital record instead of a photocopy.' },
    ],
    steps: ['Create your business account', 'Add the licenses you hold or need', 'Apply, pay and renew from your dashboard'],
  },
  {
    id: 'professional',
    slug: 'professionals',
    name: 'Licensed Professionals',
    desc: 'Maintain your credentials with a single, portable digital identity. Verified instantly for high-stakes roles in aviation, healthcare, or law.',
    img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1600',
    icon: Users,
    headline: 'Your credentials, verified wherever you work.',
    intro:
      'Doctors, pilots, lawyers and other licensed professionals spend too long proving they are qualified. Licensed gives you one portable record of your licenses that employers and regulators can check in seconds.',
    problems: [
      'Re-submitting the same certificates to every new employer',
      'Paper certificates that are easy to lose and easy to forge',
      'Renewals that depend on remembering a date years away',
    ],
    benefits: [
      { title: 'One portable record', body: 'Keep every license and certification you hold in a single verified profile.' },
      { title: 'Instant verification', body: 'Employers and regulators confirm your status directly, without chasing paperwork.' },
      { title: 'Renew in minutes', body: 'Renew online and keep working without a gap in your credentials.' },
    ],
    steps: ['Create your account', 'Add your licenses and certifications', 'Share a verifiable link when you need to prove them'],
  },
  {
    id: 'government',
    slug: 'government',
    name: 'Government Agencies',
    desc: 'Modernize your national registries with automated issuance and fraud prevention. Build an ecosystem of trust through secure infrastructure.',
    img: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=1600',
    icon: Shield,
    headline: 'Move licensing off paper, without losing control.',
    intro:
      'Agencies that issue licenses still process much of it by hand: paper forms, manual checks and physical certificates. Licensed digitises the whole lifecycle, from application to renewal, while your team keeps the final say on every approval.',
    problems: [
      'Queues and backlogs from paper-based applications and renewals',
      'Certificates that are hard to verify and easy to forge',
      'Fees collected through slow, hard-to-reconcile channels',
    ],
    benefits: [
      { title: 'Digital issuance and renewal', body: 'Receive applications online, review them in one queue and issue certificates digitally.' },
      { title: 'Built-in verification', body: 'Every certificate can be checked against your registry, which makes forgeries easy to catch.' },
      { title: 'Payments that reconcile', body: 'Collect fees online with each payment tied to the license it was for.' },
    ],
    steps: ['Book a demo with our team', 'Map your license types and approval steps', 'Launch a pilot with one license category'],
  },
];

export const segmentBySlug = (slug: string) => SEGMENTS.find((s) => s.slug === slug);

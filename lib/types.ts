export type NavLink = {
  label: string;
  href: string;
};

export type Service = {
  num: string;
  title: string;
  short: string;
  blurb: string;
  chips: string[];
};

export type ProcessStep = {
  num: string;
  title: string;
  copy: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export type Article = {
  slug: string;
  cat: string;
  time: string;
  title: string;
  excerpt: string;
  src: string;
  paragraphs: string[];
};

export type CaseStudy = {
  slug: string;
  tag: string;
  title: string;
  result: string;
  src: string;
  client: string;
  timeline: string;
  scope: string;
  challenge: string;
  approach: string;
  outcome: string;
  highlights: string[];
};

export type Value = {
  title: string;
  copy: string;
};

export type TeamMember = {
  name: string;
  role: string;
  src: string;
};

export type EngagementModel = {
  title: string;
  copy: string;
  best: string;
};

// =============================================================================
// SITE CONTENT — single source of truth.
// Rebrand the entire site by editing the values in this file.
// Nothing here is wired to a backend; it is all static text and image URLs.
// =============================================================================

import type { LucideIcon } from 'lucide-react';
import {
  Home,
  Building2,
  Hammer,
  PencilRuler,
  Layers,
  ClipboardList,
} from 'lucide-react';

// ---- Company identity -------------------------------------------------------
export const company = {
  name: 'Northfield Builders Co.',
  tagline: 'General contractors building homes and businesses that stand the test of time.',
  serviceArea: 'Serving Northfield and the greater Twin Valley region.',
  phone: '(507) 555-0142',
  email: 'build@northfieldbuilders.com',
  address: '218 Mill Street, Northfield, MN 55057',
  hours: 'Mon–Fri 7:00am – 5:00pm',
};

// ---- Header navigation links (anchor targets must match section ids) --------
export const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

// ---- Hero -------------------------------------------------------------------
export const hero = {
  headline: 'Built right. Built to last.',
  subhead:
    'Family-run general contractors delivering durable residential and commercial construction across the region.',
  // Hero photo (served from the public/ folder). Swap this for your own.
  image: '/hero-home.webp',
};

// ---- Trust bar stats --------------------------------------------------------
export const stats = [
  { value: '35+', label: 'Years in business' },
  { value: '640+', label: 'Projects completed' },
  { value: 'Licensed', label: 'Licensed & insured' },
  { value: 'Zero', label: 'Lost-time safety record' },
];

// ---- Services ---------------------------------------------------------------
export interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const services: Service[] = [
  {
    icon: Home,
    title: 'Residential construction',
    description:
      'Custom homes built around how you actually live. We manage every trade so the result is tight, warm, and finished to the detail.',
  },
  {
    icon: Building2,
    title: 'Commercial build-outs',
    description:
      'Retail, office, and hospitality spaces delivered on schedule. We work around your opening date and keep the site clean and safe.',
  },
  {
    icon: Hammer,
    title: 'Renovations & additions',
    description:
      'Reworking older spaces without losing their character. We protect what works and rebuild what does not.',
  },
  {
    icon: PencilRuler,
    title: 'Design-build',
    description:
      'One accountable team from first sketch to final walkthrough. Design and construction under one roof means fewer surprises.',
  },
  {
    icon: Layers,
    title: 'Concrete & foundations',
    description:
      'Footings, slabs, and foundations poured to spec and built to carry the load. The part nobody sees, done right the first time.',
  },
  {
    icon: ClipboardList,
    title: 'Project management',
    description:
      'Clear schedules, honest budgets, and a single point of contact. You always know what is happening and what comes next.',
  },
];

// ---- Projects (gallery + lightbox) ------------------------------------------
export interface Project {
  title: string;
  location: string;
  type: string;
  image: string;
  description: string;
}

export const projects: Project[] = [
  {
    title: 'Maple Ridge Farmhouse',
    location: 'Northfield, MN',
    type: 'Modern farmhouse',
    image: '/project-farmhouse-colonial.webp',
    description:
      'A 3,200 sq ft stick-framed modern farmhouse colonial with board-and-batten siding, black windows, and a full-width covered porch, completed in eleven months.',
  },
  {
    title: 'Division Street Offices',
    location: 'Faribault, MN',
    type: 'Commercial build-out',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80',
    description:
      'A full interior build-out of a two-story office suite, including new mechanical systems, glass partitions, and an accessible entrance.',
  },
  {
    title: 'Lakeside Framing',
    location: 'Dundas, MN',
    type: 'Framing & structure',
    image:
      'https://images.unsplash.com/photo-1416339306562-f3d12fefd36f?auto=format&fit=crop&w=1600&q=80',
    description:
      'Structural framing for a lakefront home engineered for heavy snow loads and large south-facing window walls.',
  },
  {
    title: 'Heritage Barn Conversion',
    location: 'Cannon Falls, MN',
    type: 'Renovation',
    image:
      'https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=1600&q=80',
    description:
      'A century-old barn carefully reinforced and converted into an event space while preserving the original timber frame.',
  },
  {
    title: 'Mill Street Retail',
    location: 'Northfield, MN',
    type: 'Commercial renovation',
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80',
    description:
      'A downtown storefront restoration bringing a historic facade back to life with modern, energy-efficient systems behind it.',
  },
  {
    title: 'Oak Hollow Georgian',
    location: 'Lakeville, MN',
    type: 'New home build',
    image: '/project-georgian.webp',
    description:
      'A symmetrical two-story Georgian colonial with a traditional brick facade, multi-pane windows, and a pedimented center entry, built on a full stick-frame structure.',
  },
];

// ---- About ------------------------------------------------------------------
export const about = {
  heading: 'A builder your neighbors recommend',
  story:
    'Northfield Builders Co. started in 1989 with one crew, one truck, and a simple promise: do honest work and stand behind it. Three decades later we are still family-run, still local, and still showing up on time. We build homes and businesses for the people we see at the hardware store and the hockey rink, and that is exactly why we never cut corners.',
  image: '/about-drafting.webp',
  values: [
    {
      title: 'Craftsmanship',
      detail: 'Every joint, seam, and finish is built like it is going in our own home.',
    },
    {
      title: 'Straight talk',
      detail: 'Clear budgets and honest timelines, with no surprises buried in the fine print.',
    },
    {
      title: 'Shown up for',
      detail: 'We answer the phone, keep our commitments, and stand behind our work for the long haul.',
    },
  ],
};

// ---- Testimonials -----------------------------------------------------------
export interface Testimonial {
  quote: string;
  name: string;
  projectType: string;
  town: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      'They finished our home two weeks early and the quality is incredible. Every subcontractor they brought in was respectful and clean.',
    name: 'Sarah & Mark Lindgren',
    projectType: 'New home build',
    town: 'Northfield, MN',
  },
  {
    quote:
      'Our storefront renovation stayed on budget to the dollar. When a surprise came up behind the walls, they walked us through the options honestly.',
    name: 'Dana Whitfield',
    projectType: 'Commercial renovation',
    town: 'Faribault, MN',
  },
  {
    quote:
      'The addition looks like it was always part of the house. Neighbors cannot tell where the old roof ends and the new one begins.',
    name: 'Tom Easley',
    projectType: 'Home addition',
    town: 'Lakeville, MN',
  },
];

// ---- Contact form: project type options -------------------------------------
export const projectTypeOptions = [
  'Residential construction',
  'Commercial build-out',
  'Renovation or addition',
  'Design-build',
  'Concrete or foundation',
  'Something else',
];

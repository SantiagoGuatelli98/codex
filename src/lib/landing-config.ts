export type LandingConfig = {
  businessName: string;
  industry: string;
  slogan: string;
  shortDescription: string;
  benefits: TextItem[];
  services: TextItem[];
  testimonials: Testimonial[];
  gallery: GalleryImage[];
  faqs: FaqItem[];
  contact: ContactInfo;
  whatsapp: WhatsAppInfo;
  instagram: InstagramInfo;
  colors: ColorTokens;
  typography: TypographyTokens;
  seo: SeoInfo;
  ui: UiCopy;
};

export type TextItem = {
  title: string;
  description: string;
};

export type Testimonial = {
  quote: string;
  author: string;
  role: string;
};

export type GalleryImage = {
  src: string;
  alt: string;
  title?: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type ContactInfo = {
  phone: string;
  email: string;
  address: string;
  hours: string;
};

export type WhatsAppInfo = {
  number: string;
  message: string;
};

export type InstagramInfo = {
  handle: string;
  url: string;
};

export type ColorTokens = {
  background: string;
  surface: string;
  text: string;
  muted: string;
  primary: string;
  primaryText: string;
  accent: string;
  border: string;
};

export type TypographyTokens = {
  heading: string;
  body: string;
};

export type SeoInfo = {
  title: string;
  description: string;
};

export type UiCopy = {
  badge: string;
  primaryCta: string;
  secondaryCta: string;
  nav: {
    benefits: string;
    services: string;
    gallery: string;
    faq: string;
  };
  sectionTitles: {
    benefits: string;
    services: string;
    testimonials: string;
    gallery: string;
    faq: string;
    contact: string;
  };
  sectionDescriptions: {
    benefits: string;
    services: string;
    gallery: string;
    contact: string;
  };
  contactLabels: {
    phone: string;
    email: string;
    address: string;
    hours: string;
    instagram: string;
  };
  footerText: string;
};


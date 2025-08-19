export interface BlueMarblePage {
  hero: {
    title: string;
    description: string;
  };
  overview: {
    title: string;
    paragraphs: string[];
  };
  learn: {
    title: string;
    items: string[];
  };
  installation: {
    title: string;
    browsers: Array<{
      name: string;
      steps: Array<{ text: string; img?: string; alt?: string }>;
    }>;
  };
  template_instructions: {
    title: string;
    steps: Array<{ text: string; img?: string; alt?: string }>;
  };
  template_settings: {
    title: string;
    transparent_pixels: { title: string; description: string };
    coordinates: { title: string; description: string };
  };
  versioning: {
    title: string;
    description: string;
    bullets: string[];
  };
  licenses: {
    title: string;
    description: string;
  };
  faq: {
    title: string;
    items: Array<{ q: string; a: string }>;
  };
  seo: {
    meta_title: string;
    meta_description: string;
    keywords: string;
  };
}

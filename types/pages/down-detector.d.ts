export interface DownDetectorPage {
  title: string;
  subtitle: string;
  seo: {
    meta_title: string;
    meta_description: string;
    keywords: string;
  };
  how_it_works: {
    title: string;
    paragraphs: string[];
  };
  what_we_monitor: {
    title: string;
    services: Array<{
      name: string;
      description: string;
    }>;
  };
  faq: {
    title: string;
    items: Array<{
      q: string;
      a: string;
    }>;
  };
  footer: {
    automated_by: string;
    updates_frequency: string;
    support_text: string;
    support_link_text: string;
  };
}
export interface GeocodePage {
  title: string;
  subtitle: string;
  input_placeholder: string;
  search_button: string;
  select_hint: string;
  zoom_label: string;
  result_label: string;
  copy_link: string;
  open_link: string;
  copied: string;
  data_source: string;
  seo: {
    meta_title: string;
    meta_description: string;
    keywords: string;
  };
  faq: {
    title: string;
    items: Array<{ q: string; a: string }>;
  };
  what?: {
    title: string;
    description: string;
  };
  how?: {
    title: string;
    steps: string[];
  };
  why?: {
    title: string;
    bullets: string[];
  };
}

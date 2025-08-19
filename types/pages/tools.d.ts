export interface ToolCategory {
  icon: string;
  title: string;
  description: string;
  button_text: string;
  url: string;
}

export interface ToolsPage {
  badge: string;
  title: string;
  description: string;
  buttons: {
    browse_tools: string;
    join_community: string;
  };
  // Pixel converter UI texts
  converter: {
    title: string;
    description: string;
    upload_label: string;
    controls: {
      scale: string;
      zoom: string;
      pixel_size: string;
      saturation: string;
      remove_semi: string;
    };
    palettes: {
      title: string;
      free_title: string;
      free_unselect_all: string;
      paid_title: string;
      paid_select_all: string;
    };
    actions: {
      download: string;
      copy: string;
      go_wplace: string;
      reset: string;
    };
    hover_tip: string;
  };
  cta: {
    title: string;
    description: string;
    button: string;
  };
  seo?: {
    why: {
      title: string;
      items: Array<{ icon: string; title: string; description: string }>;
    };
    how: {
      title: string;
      steps: string[];
    };
    faq: {
      title: string;
      items: Array<{ q: string; a: string }>;
    };
  };
}

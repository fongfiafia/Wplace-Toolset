export interface DrawingPixelPage {
  header: {
    title: string;
    subtitle: string;
  };
  seo: {
    meta_title: string;
    meta_description: string;
    keywords: string;
  };
  tools: {
    title: string;
    pencil: string;
    eraser: string;
  };
  canvas: {
    title: string;
    gridSizeLabel: string;
    gridSizeOptions: {
      "16": string;
      "32": string;
      "64": string;
    };
    pixelSizeLabel: string;
    pixelSizeValue: string;
    showGrid: string;
  };
  actions: {
    title: string;
    clear: string;
    download: string;
    upload: string;
  };
  colors: {
    title: string;
    freeColorsTitle: string;
    premiumColorsTitle: string;
    premiumColorTooltip: string;
  };
  gallery: {
    title: string;
    subtitle: string;
    images: Array<{
      url: string;
      alt: string;
    }>;
  };
  faq: {
    title: string;
    items: Array<{
      question: string;
      answer: string;
    }>;
  };
}
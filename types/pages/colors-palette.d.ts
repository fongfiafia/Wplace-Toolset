import { Section } from "@/types/blocks/section";

export interface ColorsPalettePage {
  section: Section;
  seo: {
    meta_title: string;
    meta_description: string;
    keywords: string;
  };
}

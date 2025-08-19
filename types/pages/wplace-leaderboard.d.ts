export interface WplaceLeaderboardPage {
  title: string;
  description: string;
  seo: {
    meta_title: string;
    meta_description: string;
    keywords: string;
  };
  sections: {
    regions: {
      title: string;
      periods: {
        today: string;
        week: string;
        month: string;
        all_time: string;
      };
    };
    countries: {
      title: string;
      periods: {
        today: string;
        week: string;
        month: string;
        all_time: string;
      };
    };
    players: {
      title: string;
      periods: {
        today: string;
        week: string;
        month: string;
        all_time: string;
      };
    };
    alliances: {
      title: string;
      periods: {
        today: string;
        week: string;
        month: string;
        all_time: string;
      };
    };
  };
  loading_text: string;
  no_data_text: string;
  seo_section: {
    about: {
      badge: string;
      title: string;
      description: string;
      items: Array<{
        title: string;
        description: string;
      }>;
    };
    faq: {
      badge: string;
      title: string;
      description: string;
      items: Array<{
        question: string;
        answer: string;
      }>;
    };
    guide: {
      badge: string;
      title: string;
      sections: Array<{
        title: string;
        content: string[];
      }>;
    };
  };
}
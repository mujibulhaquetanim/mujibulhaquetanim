import data from "@/content/recommendations.json";

// Edited from /admin, see public/admin/config.yml
type Recommendation = {
  name: string;
  role: string;
  relationship: string;
  quote: string;
  url?: string;
  date?: string;
};

export const recommendations = {
  enabled: Boolean(data.enabled) && data.items.length > 0,
  items: data.items as Recommendation[],
};

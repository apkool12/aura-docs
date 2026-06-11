export type Category = "opt" | "build" | "camera" | "gesture" | "other";

export interface HubMeta {
  built_at: string;
  entry_count: number;
  categories: Record<Category, number>;
  opt_count: number;
  ssot: string;
}

export interface TroubleshootingEntry {
  id: string;
  title: string;
  category: Category;
  date: string;
  fields: Record<string, string[]>;
}

export interface TroubleshootingData {
  built_at: string;
  meta: HubMeta;
  entries: TroubleshootingEntry[];
}

import type { HubMeta, TroubleshootingData } from "./types";

import entriesPayload from "../../public/data/troubleshooting-entries.json";
import hubMeta from "../../public/data/hub-meta.json";

export function getHubMeta(): HubMeta {
  return hubMeta as HubMeta;
}

export function getTroubleshootingData(): TroubleshootingData {
  return entriesPayload as TroubleshootingData;
}

export function formatDate(date: string): string {
  if (date.length !== 8) return date;
  return `${date.slice(0, 4)}.${date.slice(4, 6)}.${date.slice(6, 8)}`;
}

import type { ReactNode } from "react";

export type CaseStudy = {
  /** The opening paragraph, also used as the page description. */
  lead: string;
  facts: { label: string; value: string }[];
  body: ReactNode;
};

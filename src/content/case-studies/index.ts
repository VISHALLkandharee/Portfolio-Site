import { routeMaster } from "./route-master";
import { saasPulse } from "./saas-pulse";
import { taskFlow } from "./task-flow";
import type { CaseStudy } from "./types";

export const caseStudies: Record<string, CaseStudy> = {
  "task-flow": taskFlow,
  "route-master": routeMaster,
  "saas-pulse": saasPulse,
};

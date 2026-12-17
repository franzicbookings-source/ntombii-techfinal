import type { Flow } from "../engine";
import { generalFlow } from "./general";
import { mkhosomuhleFlow } from "./mkhosomuhle";

/** Every questionnaire, by id. Add a client's flow here and give it a page under app/start. */
export const flows: Record<string, Flow> = {
  [generalFlow.id]: generalFlow,
  [mkhosomuhleFlow.id]: mkhosomuhleFlow,
};
export type FlowId = keyof typeof flows;


export enum ItemStatus {
  Now = 'Now',
  Next = 'Next',
  Later = 'Later',
  Skip = 'Skip',
}

export enum ItemControl {
  Mine = 'Mine',
  ThirdParty = '3rd-party',
}

export enum ItemEffort {
  Low = 'L',
  Medium = 'M',
  High = 'H',
}

export interface SourceRef {
  srcId: string;
  chunkRange: string;
  snippet?: string;
}

export interface ImpactItem {
  id: string;
  title: string;
  why: string;
  status: ItemStatus;
  control: ItemControl;
  effort: ItemEffort;
  cost?: number;
  sourceRefs: SourceRef[];
  doneWhen?: string[];
  coachHistory?: CoachResponse[];
}

export interface PlanMeta {
  version: "v1";
  createdAt: string;
  updatedAt: string;
  name: string;
  sourceContent?: string;
  sourceFileIds?: string[];
}

export interface Plan {
  id: string;
  meta: PlanMeta;
  items: ImpactItem[];
}

export interface CoachResponse {
  answer: string;
  refs: { fileId: string; chunk: string; snippet: string }[];
  first_moves: string[];
  check_prereqs: string[];
  risks: string[];
  done_when: string[];
}

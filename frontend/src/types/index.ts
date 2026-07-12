export type ResourceType = 'official' | 'github' | 'youtube' | 'paper';

export interface StageResource {
  title: string;
  resource_type: ResourceType;
  url: string;
}

/** A resource in the flat, curated recommended_resources list (has its own `reason`). */
export interface RecommendedResource extends StageResource {
  description: import("react").JSX.Element;
  metadata: any;
  reason: string;
}

/**
 * A resource from the FULL ranked pool gathered by the collectors
 * (all GitHub candidates, all papers, all videos) — not just the
 * AI's curated top picks. Powers the Official/GitHub/YouTube/Papers tabs.
 */
export interface AllResource {
  resource_type: ResourceType;
  title: string;
  description: string;
  url: string;
  priority: 'HIGH' | 'MEDIUM' | 'VERY_HIGH' | string;
  metadata?: {
    stars?: number;
    language?: string;
    score?: number;
    channel?: string;
    authors?: string[];
    published?: string;
  };
}

export interface LearningStage {
  stage: number;
  title: string;
  goal: string;
  estimated_time: string;
  resources: StageResource[];
  reason: string;
}

export interface Project {
  /** Derived from the object key in raw n8n output (e.g. "Beginner"). */
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  title: string;
  description: string;
  estimated_duration: string;
  technologies: string[];
  implementation_steps: string[];
  expected_outcome: string;
}

export interface SkillGapItem {
  skill_name: string;
  why_it_matters: string;
  key_concepts: string;
  preparation_time: string;
  recommended_learning_method: string;
}

export interface RoadmapResponse {
  topic: string;
  difficulty: string;
  total_learning_time: string;
  prerequisites: string[];
  learning_path: LearningStage[];
  recommended_resources: RecommendedResource[];
  all_resources: AllResource[];
  learning_tips: string[];
  projects: Project[];
  skill_gap: SkillGapItem[];
  overall_readiness: string;
  preparation_tips: string[];
}

export interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

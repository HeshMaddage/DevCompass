export type ResourceType = 'official' | 'github' | 'youtube' | 'paper';

export interface StageResource {
  title: string;
  resource_type: ResourceType;
  url: string;
}

export interface RecommendedResource extends StageResource {
  reason: string;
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
  learning_tips: string[];
  projects: Project[];
  skill_gap: SkillGapItem[];
  overall_readiness: string;
  preparation_tips: string[];
}
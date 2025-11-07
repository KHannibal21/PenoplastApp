export type HomeExperiment =
    'thermal' |
    'buoyancy' |
    'impact' |
    'waterproof' |
    'soundproof' |
    'lightweight' |
    'durability';

  export interface ExperimentStep {
    text: string;
    tip?: string;
    image?: string;
  }

  export interface ExperimentScience {
    title: string;
    description: string;
    details: string[];
  }

  export interface RealWorldApplications {
    applications: string[];
    examples: string[];
  }

  export interface ExperimentData {
    title: string;
    subtitle: string;
    icon: string;
    duration: string;
    difficulty: 'beginner' | 'intermediate' | 'advanced';
    materials: string[];
    steps: ExperimentStep[];
    science: ExperimentScience;
    realWorld: RealWorldApplications;
    safety: string[];
    funFacts: string[];
  }
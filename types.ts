
export enum Step {
  CONTENT = 'Content',
  CAST = 'Cast',
  STORYBOARD = 'Storyboard',
  EDIT = 'Edit'
}

export enum AspectRatio {
  LANDSCAPE = '16:9',
  PORTRAIT = '9:16'
}

export interface VideoStyle {
  id: string;
  name: string;
  imageUrl: string;
  category: '3D' | 'Realistic' | 'Anime' | 'Artistic';
}

export interface Voice {
  id: string;
  name: string;
  label: string;
  avatarUrl: string;
}

export interface Character {
  id: string;
  name: string;
  gender: 'Male' | 'Female' | 'Non-binary' | 'Other';
  ageLabel: string;
  avatarUrl: string;
  locked: boolean; // Consistency lock
}

export interface Scene {
  id: string;
  index: number;
  description: string;
  prompt: string;
  imageUrl: string;
  videoUrl?: string;
  status: 'pending' | 'generated' | 'animating' | 'animated';
}

export interface ProjectState {
  step: Step;
  script: string;
  aspectRatio: AspectRatio;
  selectedStyleId: string;
  voiceId: string;
  characters: Character[];
  scenes: Scene[];
  isAnalyzingScript: boolean;
}

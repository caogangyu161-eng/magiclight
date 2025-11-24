
import { VideoStyle, AspectRatio, Character, Scene, Voice } from './types';

export const MOCK_SCRIPT = `In a futuristic neon-lit Tokyo, Kael, a rogue cyber-hacker with glowing blue implants, sprints across a rainy rooftop. 
He is being chased by a sleek, matte-black drone enforced by the Corporation. 
Kael jumps off the edge, activating his grav-boots just in time to slide down the glass facade of a skyscraper.
Suddenly, he crashes through a window into a quiet apartment where Mira, a retired android mechanic, is repairing a robotic cat.`;

export const STYLES: VideoStyle[] = [
  { id: 'pixar', name: '3D Cartoon', category: '3D', imageUrl: 'https://picsum.photos/id/10/150/150' },
  { id: 'realistic', name: 'Cinematic', category: 'Realistic', imageUrl: 'https://picsum.photos/id/15/150/150' },
  { id: 'anime', name: 'J-Anime', category: 'Anime', imageUrl: 'https://picsum.photos/id/20/150/150' },
  { id: 'watercolor', name: 'Watercolor', category: 'Artistic', imageUrl: 'https://picsum.photos/id/25/150/150' },
  { id: 'cyberpunk', name: 'Cyberpunk', category: 'Realistic', imageUrl: 'https://picsum.photos/id/30/150/150' },
  { id: 'clay', name: 'Claymation', category: '3D', imageUrl: 'https://picsum.photos/id/35/150/150' },
];

export const VOICES: Voice[] = [
  { id: 'morgan', name: 'Morgan', label: 'Deep Male', avatarUrl: 'https://picsum.photos/seed/morgan/100/100' },
  { id: 'sarah', name: 'Sarah', label: 'Soft Female', avatarUrl: 'https://picsum.photos/seed/sarah/100/100' },
  { id: 'james', name: 'James', label: 'Energetic', avatarUrl: 'https://picsum.photos/seed/james/100/100' },
  { id: 'elena', name: 'Elena', label: 'Storyteller', avatarUrl: 'https://picsum.photos/seed/elena/100/100' },
];

export const INITIAL_CHARACTERS: Character[] = [
  { 
    id: 'c1', 
    name: 'Kael', 
    gender: 'Male', 
    ageLabel: '20s', 
    avatarUrl: 'https://picsum.photos/seed/kael/200/200',
    locked: true 
  },
  { 
    id: 'c2', 
    name: 'Mira', 
    gender: 'Female', 
    ageLabel: '60s (Android)', 
    avatarUrl: 'https://picsum.photos/seed/mira/200/200',
    locked: true 
  }
];

export const MOCK_SCENES_DATA: Scene[] = [
  {
    id: 's1',
    index: 1,
    description: 'Kael sprints across a rainy rooftop in neon Tokyo.',
    prompt: 'Wide shot, cyberpunk city rooftop, rain, night, @Kael running desperately, neon signs in background, cinematic lighting',
    imageUrl: 'https://picsum.photos/seed/scene1/800/450',
    status: 'generated'
  },
  {
    id: 's2',
    index: 2,
    description: 'A matte-black drone chases Kael.',
    prompt: 'Low angle, menacing matte-black drone with red sensors, rain droplets, motion blur, high contrast',
    imageUrl: 'https://picsum.photos/seed/scene2/800/450',
    status: 'generated'
  },
  {
    id: 's3',
    index: 3,
    description: 'Kael jumps off the edge of the skyscraper.',
    prompt: 'Action shot, @Kael mid-air jumping off building edge, futuristic boots glowing, city depth below, vertigo effect',
    imageUrl: 'https://picsum.photos/seed/scene3/800/450',
    status: 'generated'
  },
  {
    id: 's4',
    index: 4,
    description: 'Mira looks up in shock as Kael crashes in.',
    prompt: 'Interior apartment, @Mira holding robotic cat, looking shocked towards window, glass shattering, dust particles',
    imageUrl: 'https://picsum.photos/seed/scene4/800/450',
    status: 'generated'
  }
];

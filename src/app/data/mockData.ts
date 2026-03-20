export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number; // in seconds
  coverArt: string;
  energy: number; // 0-100
  mood: 'energetic' | 'chill' | 'melancholic' | 'uplifting' | 'intense' | 'peaceful';
  genre: string;
  year: number;
  color: string; // dominant color from album art
}

export interface Playlist {
  id: string;
  name: string;
  description: string;
  coverArt: string;
  songs: string[]; // song IDs
  createdAt: Date;
  isPublic: boolean;
}

export interface Album {
  id: string;
  title: string;
  artist: string;
  coverArt: string;
  year: number;
  songs: string[];
}

export const songs: Song[] = [
  {
    id: '1',
    title: 'Midnight Echoes',
    artist: 'Neon Horizon',
    album: 'Digital Dreams',
    duration: 245,
    coverArt: 'https://images.unsplash.com/photo-1771301455501-694654813e1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbGJ1bSUyMGNvdmVyJTIwYXJ0JTIwZGFyayUyMGFlc3RoZXRpY3xlbnwxfHx8fDE3NzM3Nzg2MzR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    energy: 75,
    mood: 'energetic',
    genre: 'Electronic',
    year: 2024,
    color: '#8b5cf6',
  },
  {
    id: '2',
    title: 'Neon Pulse',
    artist: 'Synthwave Collective',
    album: 'Retrograde',
    duration: 198,
    coverArt: 'https://images.unsplash.com/photo-1741745978060-9add161ba2c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJvbmljJTIwbXVzaWMlMjBuZW9uJTIwbGlnaHRzfGVufDF8fHx8MTc3Mzc3ODYzNXww&ixlib=rb-4.1.0&q=80&w=1080',
    energy: 90,
    mood: 'intense',
    genre: 'Synthwave',
    year: 2025,
    color: '#ec4899',
  },
  {
    id: '3',
    title: 'Velvet Nights',
    artist: 'The Blue Notes',
    album: 'Smooth Sessions',
    duration: 312,
    coverArt: 'https://images.unsplash.com/photo-1654943975174-602791f69c09?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXp6JTIwdmlueWwlMjByZWNvcmQlMjB2aW50YWdlfGVufDF8fHx8MTc3Mzc3ODYzNXww&ixlib=rb-4.1.0&q=80&w=1080',
    energy: 35,
    mood: 'chill',
    genre: 'Jazz',
    year: 2023,
    color: '#f59e0b',
  },
  {
    id: '4',
    title: 'Electric Storm',
    artist: 'The Voltage',
    album: 'Live at Madison',
    duration: 267,
    coverArt: 'https://images.unsplash.com/photo-1621276921502-c04982edd1ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpZSUyMHJvY2slMjBjb25jZXJ0JTIwc3RhZ2V8ZW58MXx8fHwxNzczNzc4NjM2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    energy: 95,
    mood: 'intense',
    genre: 'Rock',
    year: 2024,
    color: '#ef4444',
  },
  {
    id: '5',
    title: 'Urban Rhymes',
    artist: 'MC Cipher',
    album: 'Street Poetry',
    duration: 189,
    coverArt: 'https://images.unsplash.com/photo-1637191173577-e9e8f1081396?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaXAlMjBob3AlMjB1cmJhbiUyMHN0cmVldCUyMGFydHxlbnwxfHx8fDE3NzM3Nzg2MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    energy: 80,
    mood: 'energetic',
    genre: 'Hip-Hop',
    year: 2025,
    color: '#3b82f6',
  },
  {
    id: '6',
    title: 'Symphony No. 9',
    artist: 'Vienna Philharmonic',
    album: 'Classical Masterworks',
    duration: 456,
    coverArt: 'https://images.unsplash.com/photo-1519683000900-034603c717b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGFzc2ljYWwlMjBtdXNpYyUyMG9yY2hlc3RyYSUyMHN5bXBob255fGVufDF8fHx8MTc3Mzc3ODYzN3ww&ixlib=rb-4.1.0&q=80&w=1080',
    energy: 60,
    mood: 'uplifting',
    genre: 'Classical',
    year: 2022,
    color: '#fbbf24',
  },
  {
    id: '7',
    title: 'Forest Rain',
    artist: 'Ambient Collective',
    album: 'Nature Sounds Vol. 2',
    duration: 378,
    coverArt: 'https://images.unsplash.com/photo-1713844747054-a07b680e84f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbWJpZW50JTIwbmF0dXJlJTIwZm9yZXN0JTIwY2FsbXxlbnwxfHx8fDE3NzM3Nzg2Mzd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    energy: 20,
    mood: 'peaceful',
    genre: 'Ambient',
    year: 2024,
    color: '#10b981',
  },
  {
    id: '8',
    title: 'Starlight',
    artist: 'Luna Pop',
    album: 'Cosmic Energy',
    duration: 223,
    coverArt: 'https://images.unsplash.com/photo-1571766752116-63b1e6514b53?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3AlMjBtdXNpYyUyMGNvbG9yZnVsJTIwdmlicmFudHxlbnwxfHx8fDE3NzM3Nzg2Mzd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    energy: 70,
    mood: 'uplifting',
    genre: 'Pop',
    year: 2025,
    color: '#f472b6',
  },
];

export const playlists: Playlist[] = [
  {
    id: 'p1',
    name: 'Late Night Drives',
    description: 'Perfect soundtrack for midnight adventures',
    coverArt: 'https://images.unsplash.com/photo-1741745978060-9add161ba2c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJvbmljJTIwbXVzaWMlMjBuZW9uJTIwbGlnaHRzfGVufDF8fHx8MTc3Mzc3ODYzNXww&ixlib=rb-4.1.0&q=80&w=1080',
    songs: ['1', '2', '8'],
    createdAt: new Date('2025-01-15'),
    isPublic: true,
  },
  {
    id: 'p2',
    name: 'Focus Flow',
    description: 'Ambient sounds for deep work',
    coverArt: 'https://images.unsplash.com/photo-1713844747054-a07b680e84f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbWJpZW50JTIwbmF0dXJlJTIwZm9yZXN0JTIwY2FsbXxlbnwxfHx8fDE3NzM3Nzg2Mzd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    songs: ['7', '3', '6'],
    createdAt: new Date('2025-02-01'),
    isPublic: true,
  },
  {
    id: 'p3',
    name: 'Workout Energy',
    description: 'High-energy tracks to power through',
    coverArt: 'https://images.unsplash.com/photo-1621276921502-c04982edd1ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpZSUyMHJvY2slMjBjb25jZXJ0JTIwc3RhZ2V8ZW58MXx8fHwxNzczNzc4NjM2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    songs: ['2', '4', '5'],
    createdAt: new Date('2025-02-20'),
    isPublic: false,
  },
];

export const albums: Album[] = [
  {
    id: 'a1',
    title: 'Digital Dreams',
    artist: 'Neon Horizon',
    coverArt: 'https://images.unsplash.com/photo-1771301455501-694654813e1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbGJ1bSUyMGNvdmVyJTIwYXJ0JTIwZGFyayUyMGFlc3RoZXRpY3xlbnwxfHx8fDE3NzM3Nzg2MzR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    year: 2024,
    songs: ['1'],
  },
  {
    id: 'a2',
    title: 'Retrograde',
    artist: 'Synthwave Collective',
    coverArt: 'https://images.unsplash.com/photo-1741745978060-9add161ba2c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJvbmljJTIwbXVzaWMlMjBuZW9uJTIwbGlnaHRzfGVufDF8fHx8MTc3Mzc3ODYzNXww&ixlib=rb-4.1.0&q=80&w=1080',
    year: 2025,
    songs: ['2'],
  },
  {
    id: 'a3',
    title: 'Smooth Sessions',
    artist: 'The Blue Notes',
    coverArt: 'https://images.unsplash.com/photo-1654943975174-602791f69c09?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXp6JTIwdmlueWwlMjByZWNvcmQlMjB2aW50YWdlfGVufDF8fHx8MTc3Mzc3ODYzNXww&ixlib=rb-4.1.0&q=80&w=1080',
    year: 2023,
    songs: ['3'],
  },
];

export const moodCategories = [
  { name: 'Energetic', color: '#ec4899', energy: [70, 100] },
  { name: 'Chill', color: '#06b6d4', energy: [0, 40] },
  { name: 'Uplifting', color: '#fbbf24', energy: [50, 80] },
  { name: 'Peaceful', color: '#10b981', energy: [0, 30] },
  { name: 'Intense', color: '#ef4444', energy: [85, 100] },
];

export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function getSongsByMood(mood: string): Song[] {
  return songs.filter(song => song.mood === mood.toLowerCase());
}

export function getSongsByEnergyRange(min: number, max: number): Song[] {
  return songs.filter(song => song.energy >= min && song.energy <= max);
}

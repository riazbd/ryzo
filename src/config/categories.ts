export interface CategoryDefinition {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export const CATEGORIES: CategoryDefinition[] = [
  { id: 'health', name: 'Health', icon: 'heart', color: '#f43f5e' },
  { id: 'fitness', name: 'Fitness', icon: 'fitness', color: '#22c55e' },
  { id: 'mind', name: 'Mind', icon: 'brain', color: '#a78bfa' },
  { id: 'creativity', name: 'Creativity', icon: 'color-palette', color: '#f59e0b' },
  { id: 'social', name: 'Social', icon: 'people', color: '#38bdf8' },
  { id: 'learning', name: 'Learning', icon: 'book', color: '#6366f1' },
  { id: 'finance', name: 'Finance', icon: 'cash', color: '#10b981' },
  { id: 'spiritual', name: 'Spiritual', icon: 'star', color: '#fbbf24' },
  { id: 'other', name: 'Other', icon: 'ellipsis-horizontal', color: '#94a3b8' },
];

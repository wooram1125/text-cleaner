export interface Preset {
  id: string;
  name: string;
  description?: string;
  options: Record<string, any>;
  createdAt: number;
}

const STORAGE_KEY = 'text-cleaner-presets';

// Get all presets
export function getPresets(): Preset[] {
  if (typeof window === 'undefined') return [];
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Failed to load presets:', error);
    return [];
  }
}

// Save a preset
export function savePreset(preset: Omit<Preset, 'id' | 'createdAt'>): Preset {
  const newPreset: Preset = {
    ...preset,
    id: generateId(),
    createdAt: Date.now(),
  };

  const presets = getPresets();
  presets.push(newPreset);

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(presets));
    return newPreset;
  } catch (error) {
    console.error('Failed to save preset:', error);
    throw new Error('Failed to save preset');
  }
}

// Delete a preset
export function deletePreset(id: string): void {
  const presets = getPresets().filter((p) => p.id !== id);

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(presets));
  } catch (error) {
    console.error('Failed to delete preset:', error);
    throw new Error('Failed to delete preset');
  }
}

// Update a preset
export function updatePreset(id: string, updates: Partial<Preset>): Preset | null {
  const presets = getPresets();
  const index = presets.findIndex((p) => p.id === id);

  if (index === -1) {
    return null;
  }

  presets[index] = { ...presets[index], ...updates };

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(presets));
    return presets[index];
  } catch (error) {
    console.error('Failed to update preset:', error);
    throw new Error('Failed to update preset');
  }
}

// Get a preset by ID
export function getPreset(id: string): Preset | null {
  const presets = getPresets();
  return presets.find((p) => p.id === id) || null;
}

// Generate a unique ID
function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2);
}

// Export all presets as JSON
export function exportPresets(): string {
  const presets = getPresets();
  return JSON.stringify(presets, null, 2);
}

// Import presets from JSON
export function importPresets(json: string): number {
  try {
    const imported = JSON.parse(json) as Preset[];
    const existing = getPresets();
    const merged = [...existing, ...imported];
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
    return imported.length;
  } catch (error) {
    console.error('Failed to import presets:', error);
    throw new Error('Invalid preset format');
  }
}


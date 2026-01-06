
export interface JournalEntry {
  id: string;
  date: string;
  gratitude: string[];
  flow: string;
  intentions: Intention[];
  mood: number;
  aiInsight?: AIInsight;
}

export interface Intention {
  id: string;
  text: string;
  completed: boolean;
}

export interface AIInsight {
  moodSummary: string;
  growthPrompt: string;
  timestamp: string;
}

export enum StorageKeys {
  JOURNAL_ENTRIES = 'mindfulflow_entries',
  CURRENT_DRAFT = 'mindfulflow_draft'
}

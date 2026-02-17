
export enum TimeUnit {
  WEEK = 'WEEK',
  MONTH = 'MONTH',
  YEAR = 'YEAR'
}

export interface LifeObject {
  id: string;
  name: string;
  birthDate: string; // ISO string
  expectedLifespanYears?: number; // Optional
  color?: string;
}

export interface LifeStats {
  spent: number;
  remaining: number | null;
  total: number | null;
  percentage: number | null;
}

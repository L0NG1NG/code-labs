
import { TimeUnit } from '../types';

export const calculateLifeStats = (birthDate: Date, lifespanYears: number | undefined, unit: TimeUnit) => {
  const now = new Date();
  const spentDiffMs = now.getTime() - birthDate.getTime();

  let spent: number;
  switch (unit) {
    case TimeUnit.YEAR:
      spent = now.getFullYear() - birthDate.getFullYear();
      break;
    case TimeUnit.MONTH:
      spent = (now.getFullYear() - birthDate.getFullYear()) * 12 + (now.getMonth() - birthDate.getMonth());
      break;
    case TimeUnit.WEEK:
    default:
      spent = Math.floor(spentDiffMs / (1000 * 60 * 60 * 24 * 7));
      break;
  }
  spent = Math.max(0, spent);

  if (!lifespanYears) {
    return { total: null, spent, remaining: null, percentage: null };
  }

  const endDate = new Date(birthDate);
  endDate.setFullYear(birthDate.getFullYear() + lifespanYears);
  const totalDiffMs = endDate.getTime() - birthDate.getTime();

  let total: number;
  switch (unit) {
    case TimeUnit.YEAR:
      total = lifespanYears;
      break;
    case TimeUnit.MONTH:
      total = lifespanYears * 12;
      break;
    case TimeUnit.WEEK:
    default:
      total = Math.floor(totalDiffMs / (1000 * 60 * 60 * 24 * 7));
      break;
  }

  const clampedSpent = Math.min(spent, total);
  const remaining = total - clampedSpent;
  const percentage = (clampedSpent / total) * 100;

  return { total, spent: clampedSpent, remaining, percentage };
};

export const formatDate = (dateStr: string) => {
  return new Date(dateStr).toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

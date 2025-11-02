import { format } from 'date-fns';

export const formatDate = (dateString: string): string => {
  try {
    return format(new Date(dateString), 'dd-MM-yyyy');
  } catch {
    return 'Unknown';
  }
};

export const formatHeight = (cm: string): string => {
  if (cm === 'unknown') return 'Unknown';
  const meters = parseInt(cm) / 100;
  return `${meters.toFixed(2)} m`;
};

export const formatPopulation = (pop: string): string => {
  if (pop === 'unknown') return 'Unknown';
  return parseInt(pop).toLocaleString();
};
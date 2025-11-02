import { Loader2 } from 'lucide-react';

export const LoadingSpinner: React.FC = () => (
  <div className="flex justify-center py-12">
    <Loader2 className="w-8 h-8  h-8 text-yellow-400 animate-spin" />
  </div>
);
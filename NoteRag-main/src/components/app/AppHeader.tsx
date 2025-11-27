import { MessageSquare, Home } from 'lucide-react';
import { Button } from '../ui/Button';

interface AppHeaderProps {
  onBackToHome: () => void;
}

export function AppHeader({ onBackToHome }: AppHeaderProps) {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
            <MessageSquare className="text-white" size={18} />
          </div>
          <span className="text-xl font-bold text-gray-900">NoteRag</span>
        </div>

        <Button variant="ghost" onClick={onBackToHome} className="gap-2">
          <Home size={18} />
          <span className="hidden sm:inline">Home</span>
        </Button>
      </div>
    </header>
  );
}

import { useState } from 'react';
import { Link2, Loader2, CheckCircle2 } from 'lucide-react';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { extractYouTubeId, getYouTubeThumbnail, isValidYouTubeUrl } from '../../utils/youtube';

interface VideoInputProps {
  onVideoSubmit: (videoId: string) => void;
  isLoading?: boolean;
}

export function VideoInput({ onVideoSubmit, isLoading }: VideoInputProps) {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');
  const [videoId, setVideoId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!url.trim()) {
      setError('Please enter a YouTube URL');
      return;
    }

    if (!isValidYouTubeUrl(url)) {
      setError('Please enter a valid YouTube URL');
      return;
    }

    const id = extractYouTubeId(url);
    if (id) {
      setVideoId(id);
      onVideoSubmit(id);
    }
  };

  const handleReset = () => {
    setUrl('');
    setVideoId(null);
    setError('');
  };

  if (videoId) {
    return (
      <div className="space-y-4">
        <div className="relative rounded-xl overflow-hidden border border-gray-200 bg-white shadow-sm">
          <img
            src={getYouTubeThumbnail(videoId)}
            alt="Video thumbnail"
            className="w-full aspect-video object-cover"
          />
          <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500 text-white text-sm font-medium">
            <CheckCircle2 size={16} />
            <span>Video loaded</span>
          </div>
        </div>
        <Button variant="secondary" onClick={handleReset} className="w-full">
          Load Different Video
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex items-start gap-3">
        <div className="pt-2.5">
          <Link2 className="text-gray-400" size={20} />
        </div>
        <div className="flex-1">
          <Input
            type="text"
            placeholder="Paste YouTube URL here..."
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              setError('');
            }}
            error={error}
            disabled={isLoading}
          />
        </div>
      </div>

      <Button
        type="submit"
        disabled={isLoading || !url.trim()}
        className="w-full"
      >
        {isLoading ? (
          <>
            <Loader2 className="animate-spin mr-2" size={18} />
            Loading video...
          </>
        ) : (
          'Start Chatting'
        )}
      </Button>

      <p className="text-sm text-gray-500 text-center">
        Paste any YouTube link to begin asking questions
      </p>
    </form>
  );
}

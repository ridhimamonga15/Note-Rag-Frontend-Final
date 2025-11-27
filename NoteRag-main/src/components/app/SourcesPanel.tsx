import { Clock, ExternalLink } from 'lucide-react';

export interface SourceSnippet {
  id: string;
  text: string;
  timestamp: number;
  url?: string;
}

interface SourcesPanelProps {
  sources: SourceSnippet[];
  videoId: string | null;
}

function formatTimestamp(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);

  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
  return `${minutes}:${secs.toString().padStart(2, '0')}`;
}

export function SourcesPanel({ sources, videoId }: SourcesPanelProps) {
  if (!videoId) {
    return (
      <div className="h-full flex items-center justify-center p-6">
        <div className="text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mx-auto">
            <Clock size={24} className="text-gray-400" />
          </div>
          <p className="text-gray-600 text-sm">
            Sources and timestamps will appear here
          </p>
        </div>
      </div>
    );
  }

  if (sources.length === 0) {
    return (
      <div className="h-full flex items-center justify-center p-6">
        <div className="text-center space-y-3">
          <p className="text-gray-600 text-sm">
            Ask a question to see relevant sources
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto">
      <div className="p-6 space-y-4">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <Clock size={20} />
          Sources
        </h3>

        <div className="space-y-3">
          {sources.map((source) => (
            <div
              key={source.id}
              className="bg-white rounded-xl p-4 border border-gray-200 hover:border-blue-300 transition-colors space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="px-2 py-1 rounded-md bg-blue-50 text-blue-700 text-xs font-medium">
                    {formatTimestamp(source.timestamp)}
                  </div>
                </div>
                {source.url && (
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-blue-600 transition-colors"
                    aria-label="Open in YouTube"
                  >
                    <ExternalLink size={16} />
                  </a>
                )}
              </div>

              <p className="text-sm text-gray-700 leading-relaxed">
                {source.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

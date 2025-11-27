import { useState } from 'react';
import { AppHeader } from '../components/app/AppHeader';
import { VideoInput } from '../components/app/VideoInput';
import { ChatInterface } from '../components/app/ChatInterface';
import { SourcesPanel, SourceSnippet } from '../components/app/SourcesPanel';

interface AppPageProps {
  onBackToHome: () => void;
}

export function AppPage({ onBackToHome }: AppPageProps) {
  const [videoId, setVideoId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [sources, setSources] = useState<SourceSnippet[]>([]);

  const handleVideoSubmit = async (id: string) => {
    setIsLoading(true);
    try {
      setVideoId(id);
      await new Promise(resolve => setTimeout(resolve, 1000));
    } catch (error) {
      console.error('Error loading video:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendMessage = async (message: string) => {
    setIsLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));

      const mockResponse = `Based on the video content, here's what I found: This is a demonstration response. In a production environment, this would be replaced with actual AI-generated answers from your backend API.`;

      if (typeof (window as any).addAssistantMessage === 'function') {
        (window as any).addAssistantMessage(mockResponse);
      }

      const mockSources: SourceSnippet[] = [
        {
          id: '1',
          text: 'This is an example transcript snippet that would be extracted from the video at this timestamp.',
          timestamp: 125,
          url: `https://youtube.com/watch?v=${videoId}&t=125s`
        },
        {
          id: '2',
          text: 'Another relevant section from the video transcript that supports the answer provided above.',
          timestamp: 247,
          url: `https://youtube.com/watch?v=${videoId}&t=247s`
        }
      ];

      setSources(mockSources);

    } catch (error) {
      console.error('Error sending message:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <AppHeader onBackToHome={onBackToHome} />

      <div className="flex-1 overflow-hidden">
        <div className="h-full grid lg:grid-cols-[350px_1fr_350px] md:grid-cols-[300px_1fr] grid-cols-1">
          <div className="border-r border-gray-200 bg-white p-6 overflow-y-auto">
            <div className="space-y-4">
              <div>
                <h2 className="text-lg font-semibold text-gray-900 mb-2">
                  Video Source
                </h2>
                <p className="text-sm text-gray-600 mb-4">
                  Load a YouTube video to start chatting
                </p>
              </div>

              <VideoInput
                onVideoSubmit={handleVideoSubmit}
                isLoading={isLoading}
              />
            </div>
          </div>

          <div className="bg-gray-50 flex flex-col">
            <ChatInterface
              videoId={videoId}
              onSendMessage={handleSendMessage}
              isLoading={isLoading}
            />
          </div>

          <div className="hidden lg:block border-l border-gray-200 bg-white">
            <SourcesPanel sources={sources} videoId={videoId} />
          </div>
        </div>
      </div>
    </div>
  );
}

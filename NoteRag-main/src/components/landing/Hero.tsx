import { PlayCircle } from 'lucide-react';
import { Button } from '../ui/Button';

interface HeroProps {
  onGetStarted: () => void;
}

export function Hero({ onGetStarted }: HeroProps) {
  return (
    <section className="relative px-6 py-20 md:py-32 lg:py-40">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 text-sm font-medium">
            <PlayCircle size={16} />
            <span>AI-Powered Video Intelligence</span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
            Chat with any
            <span className="block text-blue-600">YouTube video</span>
          </h1>

          <p className="max-w-2xl mx-auto text-xl md:text-2xl text-gray-600 leading-relaxed">
            Extract knowledge instantly. Ask questions, get answers with exact timestamps.
            Turn hours of content into minutes of insight.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button size="lg" onClick={onGetStarted} className="min-w-[200px]">
              Get Started Free
            </Button>
            <Button size="lg" variant="ghost" className="min-w-[200px]">
              Watch Demo
            </Button>
          </div>
        </div>

        <div className="mt-16 md:mt-24 relative">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-200 bg-white p-2">
            <div className="aspect-video bg-gradient-to-br from-blue-50 to-gray-100 rounded-lg flex items-center justify-center">
              <div className="text-center space-y-4">
                <PlayCircle size={64} className="mx-auto text-blue-600" />
                <p className="text-gray-600 font-medium">Product Demo Placeholder</p>
              </div>
            </div>
          </div>
          <div className="absolute -z-10 inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 blur-3xl transform translate-y-12"></div>
        </div>
      </div>
    </section>
  );
}

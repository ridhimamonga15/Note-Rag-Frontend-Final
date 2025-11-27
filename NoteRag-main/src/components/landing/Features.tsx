import { MessageSquare, Clock, Zap, Search } from 'lucide-react';

const features = [
  {
    icon: MessageSquare,
    title: 'Natural Conversations',
    description: 'Ask questions in plain English. Get clear, contextual answers from any video content.'
  },
  {
    icon: Clock,
    title: 'Exact Timestamps',
    description: 'Every answer includes precise timestamps. Jump directly to relevant moments in the video.'
  },
  {
    icon: Zap,
    title: 'Instant Knowledge',
    description: 'No need to watch hours of content. Extract insights in seconds with AI-powered understanding.'
  },
  {
    icon: Search,
    title: 'Source Citations',
    description: 'See the exact transcript snippets used to generate each answer. Full transparency, always.'
  }
];

export function Features() {
  return (
    <section className="px-6 py-20 md:py-32 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Everything you need
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Powerful AI meets intuitive design. Get answers from video content faster than ever.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mb-6">
                  <Icon className="text-blue-600" size={24} />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

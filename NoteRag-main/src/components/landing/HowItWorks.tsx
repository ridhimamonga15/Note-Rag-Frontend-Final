import { Link2, MessageCircle, Lightbulb } from 'lucide-react';

const steps = [
  {
    icon: Link2,
    title: 'Paste a YouTube link',
    description: 'Copy any YouTube URL and paste it into NoteRag. We handle the rest.'
  },
  {
    icon: MessageCircle,
    title: 'Ask your questions',
    description: 'Chat naturally with the video. Ask follow-ups, dig deeper, explore topics.'
  },
  {
    icon: Lightbulb,
    title: 'Get instant answers',
    description: 'Receive answers with exact timestamps and source citations. Jump to key moments.'
  }
];

export function HowItWorks() {
  return (
    <section className="px-6 py-20 md:py-32">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            How it works
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Three simple steps to unlock knowledge from any video
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative">
                <div className="text-center space-y-6">
                  <div className="relative inline-block">
                    <div className="w-16 h-16 rounded-2xl bg-blue-600 flex items-center justify-center">
                      <Icon className="text-white" size={28} />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-xl font-semibold text-gray-900">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-gray-300 to-transparent -z-10"></div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

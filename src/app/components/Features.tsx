import { Shield, Award, HeadphonesIcon, Globe } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Safe & Secure',
    description: 'Your safety is our priority with comprehensive travel insurance and 24/7 support',
  },
  {
    icon: Award,
    title: 'Award Winning',
    description: 'Recognized globally for excellence in travel services and customer satisfaction',
  },
  {
    icon: HeadphonesIcon,
    title: '24/7 Support',
    description: 'Round-the-clock assistance to ensure your journey is smooth and worry-free',
  },
  {
    icon: Globe,
    title: 'Global Coverage',
    description: 'Destinations in over 100 countries with local expertise and guidance',
  },
];

export function Features() {
  return (
    <section className="py-20 bg-blue-600 text-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/10 mb-4">
                  <Icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl mb-2">{feature.title}</h3>
                <p className="text-blue-100">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

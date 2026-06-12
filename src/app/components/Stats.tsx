import { Users, MapPin, Award, Heart } from 'lucide-react';

const stats = [
  {
    icon: Users,
    number: '50,000+',
    label: 'Happy Travelers',
  },
  {
    icon: MapPin,
    number: '100+',
    label: 'Destinations Worldwide',
  },
  {
    icon: Award,
    number: '25+',
    label: 'Years of Experience',
  },
  {
    icon: Heart,
    number: '98%',
    label: 'Customer Satisfaction',
  },
];

export function Stats() {
  return (
    <section className="py-16 bg-white border-y border-gray-200">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-blue-100 mb-4">
                  <Icon className="h-7 w-7 text-blue-600" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                  {stat.number}
                </div>
                <p className="text-gray-600">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

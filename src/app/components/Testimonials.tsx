import { Star, Quote } from 'lucide-react';
import { Card, CardContent } from './ui/card';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    location: 'New York, USA',
    rating: 5,
    comment: 'Our Bali adventure was absolutely incredible! Every detail was perfectly planned and the local guides were fantastic. Highly recommend Wanderlust!',
  },
  {
    id: 2,
    name: 'Michael Chen',
    location: 'Singapore',
    rating: 5,
    comment: 'The European Grand Tour exceeded all expectations. Amazing hotels, wonderful experiences, and a seamless journey from start to finish.',
  },
  {
    id: 3,
    name: 'Emma Williams',
    location: 'London, UK',
    rating: 5,
    comment: 'My Maldives honeymoon was a dream come true. The overwater villa was stunning and the service was impeccable. Thank you for making our special trip unforgettable!',
  },
  {
    id: 4,
    name: 'David Martinez',
    location: 'Madrid, Spain',
    rating: 5,
    comment: 'The Inca Trail trek to Machu Picchu was the adventure of a lifetime. Our guide was knowledgeable and the entire experience was well-organized.',
  },
  {
    id: 5,
    name: 'Lisa Anderson',
    location: 'Toronto, Canada',
    rating: 5,
    comment: 'Iceland\'s Northern Lights tour was magical! From glacier hiking to the Blue Lagoon, every moment was unforgettable. Wanderlust made it seamless.',
  },
  {
    id: 6,
    name: 'James Wilson',
    location: 'Sydney, Australia',
    rating: 5,
    comment: 'The African Safari exceeded all our expectations. Seeing the Big Five in their natural habitat was breathtaking. Professional guides and luxury accommodations!',
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl mb-4">What Our Travelers Say</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Real experiences from real travelers who trusted us with their adventures
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="relative">
              <CardContent className="p-6">
                <Quote className="h-10 w-10 text-blue-600 mb-4 opacity-50" />
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">{testimonial.comment}</p>
                <div className="border-t pt-4">
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.location}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
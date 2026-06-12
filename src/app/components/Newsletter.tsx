import { Send } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

export function Newsletter() {
  return (
    <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl mb-4">Get Travel Inspiration</h2>
          <p className="text-xl mb-8 text-blue-100">
            Subscribe to our newsletter for exclusive deals, travel tips, and destination guides
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              className="bg-white text-gray-900 flex-1"
            />
            <Button className="bg-white text-blue-600 hover:bg-blue-50">
              <Send className="h-5 w-5 mr-2" />
              Subscribe
            </Button>
          </div>
          <p className="text-sm text-blue-200 mt-4">
            Join 50,000+ travelers who receive our weekly updates
          </p>
        </div>
      </div>
    </section>
  );
}

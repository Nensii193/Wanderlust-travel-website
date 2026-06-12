import { useState } from 'react';
import { Search, Calendar, Users, MapPin } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useNavigate } from 'react-router';

export function Hero() {
  const navigate = useNavigate();
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState('');
  const [guests, setGuests] = useState('');

  function handleSearch() {
    const params = new URLSearchParams();
    if (destination.trim()) params.set('q', destination.trim());
    if (date) params.set('date', date);
    if (guests) params.set('guests', guests);
    navigate(`/tours?${params.toString()}`);
  }

  return (
    <section id="home" className="relative h-screen flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1714412192114-61dca8f15f68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMGJlYWNoJTIwcGFyYWRpc2V8ZW58MXx8fHwxNzcyNjc5Mzk4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Tropical Beach"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <h1 className="text-5xl md:text-7xl mb-6">
          Discover Your Next Adventure
        </h1>
        <p className="text-xl md:text-2xl mb-12 max-w-2xl mx-auto">
          Explore the world's most beautiful destinations with our curated travel experiences
        </p>

        {/* Search Box */}
        <div className="bg-white rounded-lg p-6 max-w-4xl mx-auto shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="flex items-center gap-2 border rounded-md px-3 py-2">
              <MapPin className="h-5 w-5 text-gray-400" />
              <Input
                placeholder="Destination"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                className="border-0 p-0 focus-visible:ring-0 text-gray-900"
              />
            </div>
            <div className="flex items-center gap-2 border rounded-md px-3 py-2">
              <Calendar className="h-5 w-5 text-gray-400" />
              <Input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="border-0 p-0 focus-visible:ring-0 text-gray-900"
              />
            </div>
            <div className="flex items-center gap-2 border rounded-md px-3 py-2">
              <Users className="h-5 w-5 text-gray-400" />
              <Input
                type="number"
                placeholder="Guests"
                min="1"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="border-0 p-0 focus-visible:ring-0 text-gray-900"
              />
            </div>
            <Button className="w-full h-full" onClick={handleSearch}>
              <Search className="h-5 w-5 mr-2" />
              Search
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

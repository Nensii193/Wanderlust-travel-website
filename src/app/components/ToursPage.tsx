import { useState, useMemo } from 'react';
import { Clock, Users, Star, DollarSign, SlidersHorizontal, Heart, X } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { tours } from '../data/tours';
import { useBooking } from '../contexts/BookingContext';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, useSearchParams } from 'react-router';
import { toast } from 'sonner';

type SortOption = 'featured' | 'price-low' | 'price-high' | 'duration-short' | 'duration-long' | 'rating';
type CategoryFilter = 'all' | 'Cultural' | 'Adventure' | 'Luxury' | 'Beach';
type RegionFilter = 'all' | 'India' | 'World';

export function ToursPage() {
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [regionFilter, setRegionFilter] = useState<RegionFilter>('all');
  const { toggleFavoriteTour, isTourFavorite } = useBooking();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get('q') || '';

  function clearSearch() {
    searchParams.delete('q');
    setSearchParams(searchParams);
  }

  const filteredAndSortedTours = useMemo(() => {
    let filtered = categoryFilter === 'all'
      ? tours
      : tours.filter(tour => tour.category === categoryFilter);

    if (regionFilter === 'India') {
      filtered = filtered.filter(tour => tour.location?.toLowerCase().includes('india'));
    } else if (regionFilter === 'World') {
      filtered = filtered.filter(tour => !tour.location?.toLowerCase().includes('india'));
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(tour =>
        tour.title.toLowerCase().includes(q) ||
        tour.description.toLowerCase().includes(q) ||
        (tour.location && tour.location.toLowerCase().includes(q)) ||
        tour.category.toLowerCase().includes(q)
      );
    }

    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.priceValue - b.priceValue;
        case 'price-high':
          return b.priceValue - a.priceValue;
        case 'duration-short':
          return a.durationDays - b.durationDays;
        case 'duration-long':
          return b.durationDays - a.durationDays;
        case 'rating':
          return b.rating - a.rating;
        default:
          return 0;
      }
    });

    return sorted;
  }, [sortBy, categoryFilter, regionFilter, searchQuery]);

  return (
    <div className="min-h-screen bg-white pt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-5xl mb-4">
            {searchQuery ? `Results for "${searchQuery}"` : 'All Tours'}
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {searchQuery
              ? `Showing tours matching your search`
              : 'Explore our complete collection of tour packages designed for unforgettable experiences'}
          </p>
          {searchQuery && (
            <button
              onClick={clearSearch}
              className="mt-4 inline-flex items-center gap-1 text-sm text-blue-600 hover:underline"
            >
              <X className="h-4 w-4" /> Clear search
            </button>
          )}
        </div>

        {/* Filters and Sorting */}
        <div className="flex flex-col md:flex-row gap-4 mb-8 max-w-5xl mx-auto flex-wrap">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-5 w-5 text-gray-500" />
            <span className="text-sm font-medium">Region:</span>
            <Select
              value={regionFilter}
              onValueChange={(value) => setRegionFilter(value as RegionFilter)}
            >
              <SelectTrigger className="w-36">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Regions</SelectItem>
                <SelectItem value="India">🇮🇳 India</SelectItem>
                <SelectItem value="World">🌍 Worldwide</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">Category:</span>
            <Select
              value={categoryFilter}
              onValueChange={(value) => setCategoryFilter(value as CategoryFilter)}
            >
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="Cultural">Cultural</SelectItem>
                <SelectItem value="Adventure">Adventure</SelectItem>
                <SelectItem value="Luxury">Luxury</SelectItem>
                <SelectItem value="Beach">Beach</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2 flex-1">
            <span className="text-sm font-medium">Sort by:</span>
            <Select
              value={sortBy}
              onValueChange={(value) => setSortBy(value as SortOption)}
            >
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Featured</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="duration-short">Duration: Shortest</SelectItem>
                <SelectItem value="duration-long">Duration: Longest</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Results Count */}
        <div className="text-center mb-6">
          <p className="text-gray-600">
            Showing {filteredAndSortedTours.length} tour{filteredAndSortedTours.length !== 1 ? 's' : ''}
            {regionFilter === 'India' && ' · India'}
            {regionFilter === 'World' && ' · Worldwide'}
          </p>
        </div>

        {/* Tours Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredAndSortedTours.map((tour) => (
            <Card key={tour.id} className="overflow-hidden hover:shadow-xl transition-shadow group">
              <div className="relative h-56 overflow-hidden">
                <ImageWithFallback
                  src={tour.image}
                  alt={tour.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <Badge className="absolute top-4 left-4 bg-blue-600">{tour.category}</Badge>
                <button
                  onClick={() => {
                    if (!user) {
                      toast.error('Please login to save favorites');
                      navigate('/login');
                      return;
                    }
                    toggleFavoriteTour(tour.id);
                    toast.success(
                      isTourFavorite(tour.id) ? 'Removed from favorites' : 'Added to favorites'
                    );
                  }}
                  className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-colors"
                >
                  <Heart
                    className={`h-5 w-5 ${isTourFavorite(tour.id) ? 'fill-red-500 text-red-500' : 'text-gray-600'}`}
                  />
                </button>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl mb-2">{tour.title}</h3>
                <p className="text-gray-600 mb-4 text-sm">{tour.description}</p>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock className="h-4 w-4" />
                    <span>{tour.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Users className="h-4 w-4" />
                    <span>Max {tour.groupSize}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-semibold">{tour.rating}</span>
                    <span className="text-sm text-gray-500">({tour.reviews} reviews)</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t">
                  <div className="flex items-center gap-1">
                    <DollarSign className="h-5 w-5 text-blue-600" />
                    <span className="text-2xl text-blue-600">{tour.price}</span>
                  </div>
                  <Button onClick={() => navigate(`/tour/${tour.id}`)}>View Details</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredAndSortedTours.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No tours found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}

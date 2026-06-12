import { useParams, useNavigate, Link } from 'react-router';
import { tours } from '../data/tours';
import { useAuth } from '../contexts/AuthContext';
import { useBooking } from '../contexts/BookingContext';
import { useState } from 'react';
import {
  Calendar,
  Users,
  Star,
  Clock,
  MapPin,
  CheckCircle,
  Heart,
  ArrowLeft,
  CreditCard,
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { toast } from 'sonner';
import { format, addDays } from 'date-fns';

export function TourDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addBooking, toggleFavoriteTour, isTourFavorite } = useBooking();

  const tour = tours.find((t) => t.id === Number(id));
  const [startDate, setStartDate] = useState('');
  const [travelers, setTravelers] = useState(1);
  const [specialRequests, setSpecialRequests] = useState('');
  const [showPaymentDialog, setShowPaymentDialog] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  // Payment form states
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');

  if (!tour) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Tour not found</h2>
          <Link to="/tours">
            <Button>Back to Tours</Button>
          </Link>
        </div>
      </div>
    );
  }

  const isFavorite = isTourFavorite(tour.id);
  const totalPrice = tour.priceValue * travelers;

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!user) {
      toast.error('Please login to book a tour');
      navigate('/login');
      return;
    }

    if (!startDate) {
      toast.error('Please select a start date');
      return;
    }

    // Show payment dialog
    setShowPaymentDialog(true);
  };

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Create booking
    addBooking({
      userId: user!.id,
      tourId: tour.id,
      tourTitle: tour.title,
      tourImage: tour.image,
      startDate: new Date(startDate),
      travelers,
      totalPrice,
      specialRequests,
    });

    setIsProcessing(false);
    setShowPaymentDialog(false);
    toast.success('Booking confirmed! Check your dashboard for details.');
    navigate('/dashboard');
  };

  const relatedTours = tours
    .filter((t) => t.category === tour.category && t.id !== tour.id)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Image */}
      <div className="relative h-96 md:h-[500px]">
        <img src={tour.image} alt={tour.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black bg-opacity-40" />
        <div className="absolute inset-0 flex items-end">
          <div className="container mx-auto px-4 pb-12">
            <Button
              variant="outline"
              onClick={() => navigate(-1)}
              className="mb-4 bg-white/90 hover:bg-white"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{tour.title}</h1>
            <div className="flex flex-wrap items-center gap-4 text-white">
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <span className="font-semibold">{tour.rating}</span>
                <span className="text-white/90">({tour.reviews} reviews)</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                <span>{tour.duration}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                <span>Max {tour.groupSize}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About */}
            <Card>
              <CardHeader>
                <CardTitle>About This Tour</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed mb-6">{tour.description}</p>

                <h3 className="font-semibold text-lg mb-3">What's Included</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {[
                    'Professional tour guide',
                    'All entrance fees',
                    'Hotel accommodation',
                    'Daily breakfast',
                    'Airport transfers',
                    'Travel insurance',
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-2 text-gray-700">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Itinerary */}
            <Card>
              <CardHeader>
                <CardTitle>Sample Itinerary</CardTitle>
                <CardDescription>Day-by-day breakdown of your adventure</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Array.from({ length: Math.min(tour.durationDays, 5) }, (_, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center font-semibold text-blue-600">
                        {i + 1}
                      </div>
                      <div className="flex-1 pt-2">
                        <h4 className="font-semibold mb-1">Day {i + 1}</h4>
                        <p className="text-gray-600 text-sm">
                          {i === 0
                            ? 'Arrival and welcome orientation. Meet your tour guide and fellow travelers.'
                            : i === tour.durationDays - 1
                              ? 'Final day activities and departure. Transfer to airport with wonderful memories.'
                              : `Explore key attractions and experience local culture. Guided tours and free time.`}
                        </p>
                      </div>
                    </div>
                  ))}
                  {tour.durationDays > 5 && (
                    <p className="text-sm text-gray-600 italic">
                      ... and {tour.durationDays - 5} more amazing days!
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-3xl text-blue-600">{tour.price}</CardTitle>
                      <CardDescription>per person</CardDescription>
                    </div>
                    <button
                      onClick={() => {
                        if (!user) {
                          toast.error('Please login to save favorites');
                          navigate('/login');
                          return;
                        }
                        toggleFavoriteTour(tour.id);
                        toast.success(
                          isFavorite ? 'Removed from favorites' : 'Added to favorites'
                        );
                      }}
                      className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                    >
                      <Heart
                        className={`w-6 h-6 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-400'}`}
                      />
                    </button>
                  </div>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleBookingSubmit} className="space-y-4">
                    <div>
                      <Label htmlFor="startDate">Start Date</Label>
                      <Input
                        id="startDate"
                        type="date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        min={format(addDays(new Date(), 7), 'yyyy-MM-dd')}
                        required
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label htmlFor="travelers">Number of Travelers</Label>
                      <Input
                        id="travelers"
                        type="number"
                        min="1"
                        max="10"
                        value={travelers}
                        onChange={(e) => setTravelers(Number(e.target.value))}
                        required
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label htmlFor="requests">Special Requests (Optional)</Label>
                      <Textarea
                        id="requests"
                        value={specialRequests}
                        onChange={(e) => setSpecialRequests(e.target.value)}
                        placeholder="Dietary requirements, accessibility needs, etc."
                        rows={3}
                        className="mt-1"
                      />
                    </div>

                    <div className="pt-4 border-t">
                      <div className="flex justify-between mb-2">
                        <span className="text-gray-600">
                          {tour.price} × {travelers} traveler{travelers > 1 ? 's' : ''}
                        </span>
                        <span className="font-semibold">
                          ${(tour.priceValue * travelers).toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between text-lg font-bold">
                        <span>Total</span>
                        <span className="text-blue-600">${totalPrice.toLocaleString()}</span>
                      </div>
                    </div>

                    <Button type="submit" className="w-full" size="lg">
                      Book Now
                    </Button>

                    {!user && (
                      <p className="text-xs text-center text-gray-600">
                        You'll need to{' '}
                        <Link to="/login" className="text-blue-600 hover:underline">
                          login
                        </Link>{' '}
                        to complete your booking
                      </p>
                    )}
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Related Tours */}
        {relatedTours.length > 0 && (
          <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8">Similar Tours</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedTours.map((relatedTour) => (
                <Link
                  key={relatedTour.id}
                  to={`/tour/${relatedTour.id}`}
                  className="group cursor-pointer"
                >
                  <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={relatedTour.image}
                        alt={relatedTour.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-semibold mb-2 group-hover:text-blue-600 transition-colors">
                        {relatedTour.title}
                      </h3>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1 text-sm">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span>{relatedTour.rating}</span>
                        </div>
                        <span className="font-bold text-blue-600">{relatedTour.price}</span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Payment Dialog */}
      <Dialog open={showPaymentDialog} onOpenChange={setShowPaymentDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Complete Your Booking</DialogTitle>
            <DialogDescription>
              Enter your payment details to confirm your booking
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handlePayment} className="space-y-4">
            <div>
              <Label htmlFor="cardName">Cardholder Name</Label>
              <Input
                id="cardName"
                value={cardName}
                onChange={(e) => setCardName(e.target.value)}
                placeholder="John Doe"
                required
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="cardNumber">Card Number</Label>
              <Input
                id="cardNumber"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                placeholder="1234 5678 9012 3456"
                maxLength={19}
                required
                className="mt-1"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="expiry">Expiry Date</Label>
                <Input
                  id="expiry"
                  value={expiryDate}
                  onChange={(e) => setExpiryDate(e.target.value)}
                  placeholder="MM/YY"
                  maxLength={5}
                  required
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="cvv">CVV</Label>
                <Input
                  id="cvv"
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value)}
                  placeholder="123"
                  maxLength={4}
                  required
                  className="mt-1"
                />
              </div>
            </div>

            <div className="pt-4 border-t">
              <div className="flex justify-between text-lg font-bold mb-4">
                <span>Total Amount</span>
                <span className="text-blue-600">${totalPrice.toLocaleString()}</span>
              </div>
              <p className="text-xs text-gray-600 mb-4">
                <CreditCard className="w-4 h-4 inline mr-1" />
                This is a demo payment form. No real charges will be made.
              </p>
            </div>

            <div className="flex gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowPaymentDialog(false)}
                className="flex-1"
                disabled={isProcessing}
              >
                Cancel
              </Button>
              <Button type="submit" className="flex-1" disabled={isProcessing}>
                {isProcessing ? 'Processing...' : `Pay $${totalPrice.toLocaleString()}`}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

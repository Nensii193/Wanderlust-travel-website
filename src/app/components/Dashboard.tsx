import { useAuth } from '../contexts/AuthContext';
import { useBooking } from '../contexts/BookingContext';
import { tours } from '../data/tours';
import { destinations } from '../data/destinations';
import { Link, useNavigate } from 'react-router';
import { Calendar, Heart, MapPin, User, Mail, CreditCard, Clock, XCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { format } from 'date-fns';

export function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const {
    bookings,
    favoriteTours,
    favoriteDestinations,
    cancelBooking,
    toggleFavoriteTour,
    toggleFavoriteDestination,
  } = useBooking();

  if (!user) {
    navigate('/login');
    return null;
  }

  const favoritedTours = tours.filter((tour) => favoriteTours.includes(tour.id));
  const favoritedDestinations = destinations.filter((dest) =>
    favoriteDestinations.includes(dest.id)
  );

  const upcomingBookings = bookings.filter(
    (b) => b.status === 'confirmed' && b.startDate > new Date()
  );
  const pastBookings = bookings.filter(
    (b) => b.status === 'confirmed' && b.startDate <= new Date()
  );
  const cancelledBookings = bookings.filter((b) => b.status === 'cancelled');

  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-16">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Profile Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-full overflow-hidden bg-blue-500 flex items-center justify-center text-white text-2xl font-semibold">
                {user.avatar ? (
                  <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                ) : (
                  user.name.charAt(0).toUpperCase()
                )}
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">{user.name}</h1>
                <p className="text-gray-600 flex items-center gap-2 mt-1">
                  <Mail className="w-4 h-4" />
                  {user.email}
                </p>
              </div>
            </div>
            <Button variant="outline" onClick={logout}>
              Logout
            </Button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Total Bookings</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{bookings.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Upcoming Trips</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{upcomingBookings.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Favorite Tours</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{favoriteTours.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Favorite Destinations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{favoriteDestinations.length}</div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="bookings" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:inline-grid">
            <TabsTrigger value="bookings">My Bookings</TabsTrigger>
            <TabsTrigger value="favorites">Favorites</TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
          </TabsList>

          {/* Bookings Tab */}
          <TabsContent value="bookings" className="space-y-6">
            {/* Upcoming Bookings */}
            <Card>
              <CardHeader>
                <CardTitle>Upcoming Trips</CardTitle>
                <CardDescription>Your confirmed upcoming adventures</CardDescription>
              </CardHeader>
              <CardContent>
                {upcomingBookings.length === 0 ? (
                  <div className="text-center py-12">
                    <Calendar className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                    <p className="text-gray-600">No upcoming bookings</p>
                    <Link to="/tours">
                      <Button className="mt-4">Browse Tours</Button>
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {upcomingBookings.map((booking) => (
                      <div
                        key={booking.id}
                        className="border rounded-lg p-4 flex flex-col md:flex-row gap-4 hover:shadow-md transition-shadow"
                      >
                        <img
                          src={booking.tourImage}
                          alt={booking.tourTitle}
                          className="w-full md:w-48 h-32 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg mb-2">{booking.tourTitle}</h3>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-600 mb-3">
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4" />
                              <span>Departs: {format(booking.startDate, 'MMM dd, yyyy')}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <User className="w-4 h-4" />
                              <span>{booking.travelers} Traveler(s)</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <CreditCard className="w-4 h-4" />
                              <span>${booking.totalPrice.toLocaleString()}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Clock className="w-4 h-4" />
                              <span>Booked: {format(booking.bookingDate, 'MMM dd, yyyy')}</span>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Badge variant="default">Confirmed</Badge>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => {
                                if (
                                  confirm('Are you sure you want to cancel this booking?')
                                ) {
                                  cancelBooking(booking.id);
                                }
                              }}
                            >
                              <XCircle className="w-4 h-4 mr-2" />
                              Cancel Booking
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Past Bookings */}
            {pastBookings.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Past Trips</CardTitle>
                  <CardDescription>Your travel history</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {pastBookings.map((booking) => (
                      <div
                        key={booking.id}
                        className="border rounded-lg p-4 flex flex-col md:flex-row gap-4 opacity-75"
                      >
                        <img
                          src={booking.tourImage}
                          alt={booking.tourTitle}
                          className="w-full md:w-48 h-32 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg mb-2">{booking.tourTitle}</h3>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-600">
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4" />
                              <span>Departed: {format(booking.startDate, 'MMM dd, yyyy')}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <User className="w-4 h-4" />
                              <span>{booking.travelers} Traveler(s)</span>
                            </div>
                          </div>
                          <Badge variant="secondary" className="mt-2">
                            Completed
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Cancelled Bookings */}
            {cancelledBookings.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Cancelled Bookings</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {cancelledBookings.map((booking) => (
                      <div
                        key={booking.id}
                        className="border rounded-lg p-4 flex flex-col md:flex-row gap-4 opacity-60"
                      >
                        <img
                          src={booking.tourImage}
                          alt={booking.tourTitle}
                          className="w-full md:w-48 h-32 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg mb-2">{booking.tourTitle}</h3>
                          <Badge variant="destructive">Cancelled</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Favorites Tab */}
          <TabsContent value="favorites" className="space-y-6">
            {/* Favorite Tours */}
            <Card>
              <CardHeader>
                <CardTitle>Favorite Tours</CardTitle>
                <CardDescription>Tours you've saved for later</CardDescription>
              </CardHeader>
              <CardContent>
                {favoritedTours.length === 0 ? (
                  <div className="text-center py-12">
                    <Heart className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                    <p className="text-gray-600">No favorite tours yet</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {favoritedTours.map((tour) => (
                      <div key={tour.id} className="border rounded-lg overflow-hidden group">
                        <div className="relative">
                          <img
                            src={tour.image}
                            alt={tour.title}
                            className="w-full h-48 object-cover"
                          />
                          <button
                            onClick={() => toggleFavoriteTour(tour.id)}
                            className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100"
                          >
                            <Heart className="w-5 h-5 fill-red-500 text-red-500" />
                          </button>
                        </div>
                        <div className="p-4">
                          <h3 className="font-semibold mb-2">{tour.title}</h3>
                          <div className="flex justify-between items-center">
                            <span className="font-bold text-blue-600">{tour.price}</span>
                            <Link to={`/tour/${tour.id}`}>
                              <Button size="sm">View Details</Button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Favorite Destinations */}
            <Card>
              <CardHeader>
                <CardTitle>Favorite Destinations</CardTitle>
                <CardDescription>Places you want to visit</CardDescription>
              </CardHeader>
              <CardContent>
                {favoritedDestinations.length === 0 ? (
                  <div className="text-center py-12">
                    <MapPin className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                    <p className="text-gray-600">No favorite destinations yet</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {favoritedDestinations.map((destination) => (
                      <div key={destination.id} className="border rounded-lg overflow-hidden">
                        <div className="relative">
                          <img
                            src={destination.image}
                            alt={destination.name}
                            className="w-full h-48 object-cover"
                          />
                          <button
                            onClick={() => toggleFavoriteDestination(destination.id)}
                            className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100"
                          >
                            <Heart className="w-5 h-5 fill-red-500 text-red-500" />
                          </button>
                        </div>
                        <div className="p-4">
                          <h3 className="font-semibold mb-1">{destination.name}</h3>
                          <p className="text-sm text-gray-600 mb-3">{destination.country}</p>
                          <Link to={`/destination/${destination.id}`}>
                            <Button size="sm" variant="outline" className="w-full">
                              Explore
                            </Button>
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile">
            <Card>
              <CardHeader>
                <CardTitle>Profile Information</CardTitle>
                <CardDescription>Your account details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700">Full Name</label>
                  <div className="mt-1 text-gray-900">{user.name}</div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Email Address</label>
                  <div className="mt-1 text-gray-900">{user.email}</div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Member Since</label>
                  <div className="mt-1 text-gray-900">
                    {format(new Date(), 'MMMM yyyy')}
                  </div>
                </div>
                <div className="pt-4">
                  <p className="text-sm text-gray-600">
                    This is a demo account. In a real application with backend integration, you
                    would be able to update your profile, change password, and manage preferences.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

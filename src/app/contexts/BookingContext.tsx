import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Tour } from '../data/tours';

export interface Booking {
  id: string;
  userId: string;
  tourId: number;
  tourTitle: string;
  tourImage: string;
  startDate: Date;
  travelers: number;
  totalPrice: number;
  status: 'confirmed' | 'pending' | 'cancelled';
  bookingDate: Date;
  specialRequests?: string;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  submittedAt: Date;
  status: 'new' | 'read' | 'replied';
}

interface BookingContextType {
  bookings: Booking[];
  favoriteTours: number[];
  favoriteDestinations: number[];
  contactSubmissions: ContactSubmission[];
  addBooking: (booking: Omit<Booking, 'id' | 'bookingDate' | 'status'>) => void;
  cancelBooking: (bookingId: string) => void;
  toggleFavoriteTour: (tourId: number) => void;
  toggleFavoriteDestination: (destinationId: number) => void;
  isTourFavorite: (tourId: number) => boolean;
  isDestinationFavorite: (destinationId: number) => boolean;
  submitContactForm: (submission: Omit<ContactSubmission, 'id' | 'submittedAt' | 'status'>) => void;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [favoriteTours, setFavoriteTours] = useState<number[]>([]);
  const [favoriteDestinations, setFavoriteDestinations] = useState<number[]>([]);
  const [contactSubmissions, setContactSubmissions] = useState<ContactSubmission[]>([]);

  // Load data from localStorage on mount
  useEffect(() => {
    const storedBookings = localStorage.getItem('wanderlust_bookings');
    const storedFavTours = localStorage.getItem('wanderlust_favorite_tours');
    const storedFavDest = localStorage.getItem('wanderlust_favorite_destinations');
    const storedContacts = localStorage.getItem('wanderlust_contacts');

    if (storedBookings) {
      const parsed = JSON.parse(storedBookings);
      // Convert date strings back to Date objects
      const bookingsWithDates = parsed.map((b: any) => ({
        ...b,
        startDate: new Date(b.startDate),
        bookingDate: new Date(b.bookingDate),
      }));
      setBookings(bookingsWithDates);
    }

    if (storedFavTours) {
      setFavoriteTours(JSON.parse(storedFavTours));
    }

    if (storedFavDest) {
      setFavoriteDestinations(JSON.parse(storedFavDest));
    }

    if (storedContacts) {
      const parsed = JSON.parse(storedContacts);
      const contactsWithDates = parsed.map((c: any) => ({
        ...c,
        submittedAt: new Date(c.submittedAt),
      }));
      setContactSubmissions(contactsWithDates);
    }
  }, []);

  // Save bookings to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('wanderlust_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('wanderlust_favorite_tours', JSON.stringify(favoriteTours));
  }, [favoriteTours]);

  useEffect(() => {
    localStorage.setItem('wanderlust_favorite_destinations', JSON.stringify(favoriteDestinations));
  }, [favoriteDestinations]);

  useEffect(() => {
    localStorage.setItem('wanderlust_contacts', JSON.stringify(contactSubmissions));
  }, [contactSubmissions]);

  const addBooking = (booking: Omit<Booking, 'id' | 'bookingDate' | 'status'>) => {
    const newBooking: Booking = {
      ...booking,
      id: `booking_${Date.now()}_${Math.random().toString(36).substring(7)}`,
      bookingDate: new Date(),
      status: 'confirmed',
    };
    setBookings((prev) => [newBooking, ...prev]);
  };

  const cancelBooking = (bookingId: string) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: 'cancelled' as const } : b))
    );
  };

  const toggleFavoriteTour = (tourId: number) => {
    setFavoriteTours((prev) =>
      prev.includes(tourId) ? prev.filter((id) => id !== tourId) : [...prev, tourId]
    );
  };

  const toggleFavoriteDestination = (destinationId: number) => {
    setFavoriteDestinations((prev) =>
      prev.includes(destinationId)
        ? prev.filter((id) => id !== destinationId)
        : [...prev, destinationId]
    );
  };

  const isTourFavorite = (tourId: number) => favoriteTours.includes(tourId);

  const isDestinationFavorite = (destinationId: number) =>
    favoriteDestinations.includes(destinationId);

  const submitContactForm = (
    submission: Omit<ContactSubmission, 'id' | 'submittedAt' | 'status'>
  ) => {
    const newSubmission: ContactSubmission = {
      ...submission,
      id: `contact_${Date.now()}_${Math.random().toString(36).substring(7)}`,
      submittedAt: new Date(),
      status: 'new',
    };
    setContactSubmissions((prev) => [newSubmission, ...prev]);
  };

  return (
    <BookingContext.Provider
      value={{
        bookings,
        favoriteTours,
        favoriteDestinations,
        contactSubmissions,
        addBooking,
        cancelBooking,
        toggleFavoriteTour,
        toggleFavoriteDestination,
        isTourFavorite,
        isDestinationFavorite,
        submitContactForm,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (context === undefined) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
}

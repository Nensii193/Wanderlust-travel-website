
import { createBrowserRouter } from 'react-router';
import { Root } from './components/Root';
import { Home } from './components/Home';
import { DestinationDetail } from './components/DestinationDetail';
import { TourDetail } from './components/TourDetail';
import { ToursPage } from './components/ToursPage';
import { Dashboard } from './components/Dashboard';
import { BookingReceipt } from './components/BookingReceipt';
import { NotFound } from './components/NotFound';
import { Login } from './components/Login';
import { SignUp } from './components/SignUp';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: 'tours', Component: ToursPage },
      { path: 'destination/:id', Component: DestinationDetail },
      { path: 'tour/:id', Component: TourDetail },
      { path: 'dashboard', Component: Dashboard },
      { path: 'receipt', Component: BookingReceipt },
      { path: '*', Component: NotFound },
    ],
  },
  {
    path: '/login',
    Component: Login,
  },
  {
    path: '/signup',
    Component: SignUp,
  },
]);
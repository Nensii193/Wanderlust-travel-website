import { Button } from "./ui/button";
import { useNavigate } from "react-router";

export function BookingReceipt() {
  const navigate = useNavigate();

  const receipt = {
    bookingId: "BK-1024",
    customerName: "John Doe",
    tourName: "Bali Adventure Tour",
    travelers: 2,
    startDate: "15 July 2026",
    bookingDate: "12 June 2026",
    amountPaid: 19998,
    paymentStatus: "Paid",
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-lg p-8">
        <div className="text-center border-b pb-4">
          <h1 className="text-3xl font-bold text-blue-600">
            Wanderlust Travel
          </h1>
          <p className="text-gray-500">Booking Receipt</p>
        </div>

        <div className="mt-6 space-y-4">
          <div className="flex justify-between">
            <span className="font-semibold">Booking ID</span>
            <span>{receipt.bookingId}</span>
          </div>

          <div className="flex justify-between">
            <span className="font-semibold">Customer Name</span>
            <span>{receipt.customerName}</span>
          </div>

          <div className="flex justify-between">
            <span className="font-semibold">Tour Package</span>
            <span>{receipt.tourName}</span>
          </div>

          <div className="flex justify-between">
            <span className="font-semibold">Travelers</span>
            <span>{receipt.travelers}</span>
          </div>

          <div className="flex justify-between">
            <span className="font-semibold">Start Date</span>
            <span>{receipt.startDate}</span>
          </div>

          <div className="flex justify-between">
            <span className="font-semibold">Booking Date</span>
            <span>{receipt.bookingDate}</span>
          </div>

          <div className="flex justify-between">
            <span className="font-semibold">Amount Paid</span>
            <span className="text-green-600 font-bold">
              ₹{receipt.amountPaid.toLocaleString()}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="font-semibold">Payment Status</span>
            <span className="text-green-600 font-bold">
              {receipt.paymentStatus}
            </span>
          </div>
        </div>

        <div className="mt-8 flex gap-3">
          <Button
            className="flex-1"
            onClick={() => window.print()}
          >
            Print Receipt
          </Button>

          <Button
            variant="outline"
            className="flex-1"
            onClick={() => navigate("/dashboard")}
          >
            Back to Dashboard
          </Button>
        </div>

        <p className="text-center text-sm text-gray-500 mt-6">
          Thank you for booking with Wanderlust Travel.
        </p>
      </div>
    </div>
  );
}
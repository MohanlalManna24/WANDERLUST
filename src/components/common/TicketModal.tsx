import React from 'react';
import { Booking } from '../../types';
import { 
  X, 
  Printer, 
  Download, 
  QrCode, 
  MapPin, 
  Calendar, 
  Clock, 
  Users, 
  Compass, 
  ShieldCheck, 
  CheckCircle2 
} from 'lucide-react';
import { useToastStore } from '../../store/useToastStore';

interface TicketModalProps {
  booking: Booking | null;
  onClose: () => void;
}

export const TicketModal: React.FC<TicketModalProps> = ({ booking, onClose }) => {
  const { addToast } = useToastStore();

  if (!booking) return null;

  const handlePrintOrDownload = () => {
    addToast('success', 'E-Ticket Downloaded', `PDF ticket for ${booking.bookingReference} saved to device.`);
  };

  return (
    <div 
      id="ticket-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs overflow-y-auto"
    >
      <div 
        id="ticket-modal-content"
        className="relative w-full max-w-xl bg-white border border-slate-200/90 rounded-3xl shadow-2xl overflow-hidden my-6 animate-in zoom-in-95 duration-200"
      >
        {/* Modal Top Controls */}
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-slate-800" />
            <span className="font-serif font-bold text-sm text-slate-900">Official Luxury E-Ticket</span>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrintOrDownload}
              className="px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 shadow-xs"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-full transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Boarding Pass Styled Ticket */}
        <div className="p-6">
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 shadow-xs relative overflow-hidden">
            
            {/* Ticket Header */}
            <div className="flex items-start justify-between pb-4 border-b border-slate-200">
              <div>
                <span className="text-[10px] font-bold text-slate-500 tracking-widest uppercase">
                  Wanderlust Expeditions Pass
                </span>
                <h3 className="font-serif font-bold text-xl text-slate-900 mt-0.5">
                  {booking.destinationTitle}
                </h3>
                <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-slate-700" />
                  {booking.destinationCountry}
                </p>
              </div>

              <div className="text-right">
                <span className={`px-2.5 py-1 text-xs font-bold rounded-lg ${
                  booking.status === 'confirmed'
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : booking.status === 'completed'
                    ? 'bg-sky-50 text-sky-700 border border-sky-200'
                    : 'bg-rose-50 text-rose-700 border border-rose-200'
                }`}>
                  {booking.status.toUpperCase()}
                </span>
                <p className="text-[11px] font-mono text-slate-400 mt-1">
                  REF: {booking.bookingReference}
                </p>
              </div>
            </div>

            {/* Grid Information */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-b border-slate-200 text-xs">
              <div>
                <span className="text-[10px] text-slate-400 uppercase block">Departure</span>
                <strong className="text-slate-900 font-mono">{booking.departureDate}</strong>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase block">Return</span>
                <strong className="text-slate-900 font-mono">{booking.returnDate}</strong>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase block">Travelers</span>
                <strong className="text-slate-900">
                  {booking.adults} Adults{booking.children > 0 ? `, ${booking.children} Ch` : ''}
                </strong>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase block">Payment</span>
                <strong className="text-slate-900">{booking.paymentStatus} ({booking.paymentMethod})</strong>
              </div>
            </div>

            {/* Lead Passenger & Inclusions */}
            <div className="py-4 border-b border-slate-200 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Lead Passenger:</span>
                <span className="text-slate-900 font-semibold">{booking.leadTraveler.fullName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Contact Email:</span>
                <span className="text-slate-700">{booking.leadTraveler.email}</span>
              </div>
              {booking.selectedAddons.length > 0 && (
                <div className="flex justify-between">
                  <span className="text-slate-500">Add-ons:</span>
                  <span className="text-slate-900 font-medium">{booking.selectedAddons.map(a => a.name).join(', ')}</span>
                </div>
              )}
              {booking.specialRequests && (
                <div className="flex justify-between">
                  <span className="text-slate-500">Requests:</span>
                  <span className="text-slate-700 italic">{booking.specialRequests}</span>
                </div>
              )}
            </div>

            {/* Total & Barcode simulation */}
            <div className="pt-4 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-400 uppercase block">Total Amount Paid</span>
                <span className="text-xl font-bold text-slate-900 font-serif">
                  ${booking.totalPrice.toLocaleString()} USD
                </span>
              </div>

              <div className="flex items-center gap-2 bg-white p-2 rounded-xl border border-slate-200 shadow-xs">
                <QrCode className="w-8 h-8 text-slate-900" />
                <div className="text-[9px] font-mono text-slate-500 leading-tight">
                  VALIDATED<br />PASSENGER<br />{booking.bookingReference.substring(4)}
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 text-center text-xs text-slate-500">
          Present this digital or printed pass along with valid passport at luxury concierge airport greeting.
        </div>
      </div>
    </div>
  );
};

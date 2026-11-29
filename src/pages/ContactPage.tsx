import React, {useState} from 'react';
import {
  MapPin,
  Mail,
  MessageSquare,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import {HOTEL_INFO, buildWhatsAppBookingUrl} from '../data/hotel.ts';
import {ROOM_CATEGORIES} from '../data/rooms.ts';
import {Breadcrumbs} from '../components/Breadcrumbs.tsx';
import {WhatsAppIcon} from '../components/Icons.tsx';

declare global {
  interface Window {
    Tawk_API?: {
      maximize?: () => void;
      toggle?: () => void;
    };
  }
}

interface FormState {
  guestName: string;
  email: string;
  checkInDate: string;
  checkOutDate: string;
  guests: string;
  roomPreference: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  guestName: '',
  email: '',
  checkInDate: '',
  checkOutDate: '',
  guests: '2',
  roomPreference: ROOM_CATEGORIES[1].name,
  message: '',
};

export function ContactPage() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<{
    referenceId: string;
    whatsappSummaryUrl: string;
  } | null>(null);

  const updateField = (key: keyof FormState, value: string) => {
    setForm((prev) => ({...prev, [key]: value}));
    setErrors((prev) => ({...prev, [key]: undefined}));
    setServerError(null);
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (!form.guestName.trim() || form.guestName.trim().length < 2) {
      nextErrors.guestName = 'Please enter the guest full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.checkInDate) {
      nextErrors.checkInDate = 'Please select a check-in date.';
    }
    if (!form.checkOutDate) {
      nextErrors.checkOutDate = 'Please select a check-out date.';
    }
    if (form.checkInDate && form.checkOutDate && form.checkOutDate <= form.checkInDate) {
      nextErrors.checkOutDate = 'Check-out date must be after the check-in date.';
    }
    const guestsNum = Number(form.guests);
    if (!Number.isFinite(guestsNum) || guestsNum < 1 || guestsNum > 20) {
      nextErrors.guests = 'Enter between 1 and 20 guests.';
    }
    if (!form.roomPreference) {
      nextErrors.roomPreference = 'Please select a room preference.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter at least 10 characters about your stay enquiry.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setServerError(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(form),
      });
      if (res.status === 404 || res.status === 405) {
        throw new Error(
          'Online form storage is unavailable on this static host. Please send your enquiry directly using WhatsApp Booking or our reservation email.',
        );
      }
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || 'Unable to record your enquiry at this moment.');
      }
      const note = `Enquiry Ref: ${data.referenceId}\nGuest Name: ${form.guestName}\nEmail: ${form.email}\nCheck-in: ${form.checkInDate}\nCheck-out: ${form.checkOutDate}\nGuests: ${form.guests}\nMessage: ${form.message}`;
      setSubmittedRef({
        referenceId: data.referenceId,
        whatsappSummaryUrl: buildWhatsAppBookingUrl(form.roomPreference, note),
      });
      setForm(INITIAL_FORM);
    } catch (err) {
      setServerError(
        err instanceof Error
          ? err.message
          : 'Could not submit the enquiry form. Please contact us via WhatsApp Booking or email.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const openLiveChat = () => {
    if (typeof window !== 'undefined' && window.Tawk_API?.maximize) {
      window.Tawk_API.maximize();
    }
  };

  return (
    <div className="bg-[#FAF9F6]">
      <section className="bg-[#0B253A] text-white py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            light
            items={[
              {name: 'Home', path: '/'},
              {name: 'Contact Us', path: '/contact'},
            ]}
          />
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E9D8B4]">
            Reservation Desk &amp; Directions
          </p>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold text-white">
            Contact Palm Beach Hotel, Visakhapatnam
          </h1>
          <p className="mt-3 text-base text-[#CBD5E1] max-w-2xl">
            Reach our reservation desk directly via WhatsApp Booking, email, live chat, or submit your stay enquiry below.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Details & Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#E4DFD5] rounded-2xl p-6 sm:p-7 space-y-6">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#0B253A]">
                  {HOTEL_INFO.name}
                </h2>
                <p className="mt-1 text-xs text-[#52606D]">{HOTEL_INFO.category}</p>
              </div>

              <div className="space-y-4 text-sm text-[#334E68]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#0E4D7A] shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-semibold text-[#0B253A]">Hotel Address</span>
                    <p className="mt-0.5 leading-relaxed">{HOTEL_INFO.address.full}</p>
                    <a
                      href={HOTEL_INFO.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#0E4D7A] hover:underline"
                    >
                      <span>Open Google Maps Directions</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-4 border-t border-[#EFECE4]">
                  <Mail className="w-5 h-5 text-[#0E4D7A] shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-semibold text-[#0B253A]">Reservation Email</span>
                    <a
                      href={`mailto:${HOTEL_INFO.email}`}
                      className="mt-0.5 inline-block text-[#0E4D7A] hover:underline break-all"
                    >
                      {HOTEL_INFO.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#EFECE4] space-y-3">
                <a
                  href={buildWhatsAppBookingUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#0F7A6E] hover:bg-[#0C645A] text-white text-sm font-semibold transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>WhatsApp Booking</span>
                </a>
                <button
                  type="button"
                  onClick={openLiveChat}
                  className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-[#D4C5A9] hover:bg-[#F3EFE7] text-[#0B253A] text-sm font-semibold transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-[#0E4D7A]" />
                  <span>Open Live Chat Support</span>
                </button>
              </div>
            </div>

            <div className="bg-white border border-[#E4DFD5] rounded-2xl overflow-hidden">
              <div className="px-6 py-4 border-b border-[#E4DFD5]">
                <h3 className="font-serif text-xl font-semibold text-[#0B253A]">
                  Beach Road Location Map
                </h3>
              </div>
              <div className="aspect-[16/11] bg-[#E8EEF2]">
                <iframe
                  title="Palm Beach Hotel Visakhapatnam Location Map"
                  src={`https://maps.google.com/maps?q=${HOTEL_INFO.mapsEmbedQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>

          {/* Validated Reservation Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#E4DFD5] rounded-2xl p-6 sm:p-8">
              <h2 className="font-serif text-3xl font-semibold text-[#0B253A]">
                Stay &amp; Room Enquiry Form
              </h2>
              <p className="mt-2 text-sm text-[#4A5568]">
                Submit your travel dates and preferred room category. Please note that submitting an enquiry does not confirm a booking—confirmation requires verification and advance payment with our reservation desk.
              </p>

              {submittedRef ? (
                <div className="mt-8 rounded-2xl bg-[#F3EFE7] border border-[#DFD7C8] p-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#0F7A6E] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-serif text-2xl font-semibold text-[#0B253A]">
                        Enquiry Logged ({submittedRef.referenceId})
                      </h3>
                      <p className="mt-1 text-sm text-[#334E68] leading-relaxed">
                        Your enquiry details have been recorded on our reservation server. To receive room availability confirmation and advance payment instructions faster, you may also send this enquiry directly via WhatsApp Booking.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={submittedRef.whatsappSummaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0F7A6E] hover:bg-[#0C645A] text-white text-xs sm:text-sm font-semibold"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>Send Summary on WhatsApp Booking</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedRef(null)}
                      className="min-h-[44px] px-4 py-2.5 rounded-lg border border-[#D4C5A9] text-[#0B253A] text-xs sm:text-sm font-semibold hover:bg-white"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  {serverError && (
                    <div
                      role="alert"
                      className="rounded-xl bg-red-50 border border-red-200 p-4 flex items-start gap-2.5 text-sm text-red-800"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{serverError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="guestName" className="block text-xs font-semibold text-[#0B253A] mb-1.5">
                        Guest Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="guestName"
                        type="text"
                        required
                        maxLength={120}
                        value={form.guestName}
                        onChange={(e) => updateField('guestName', e.target.value)}
                        placeholder="Full name"
                        className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#D4C5A9] bg-[#FAF9F6] text-sm text-[#0B253A] focus:outline-none focus:border-[#0E4D7A]"
                      />
                      {errors.guestName && (
                        <p className="mt-1 text-xs text-red-600">{errors.guestName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold text-[#0B253A] mb-1.5">
                        Email <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        maxLength={200}
                        value={form.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        placeholder="guest@example.com"
                        className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#D4C5A9] bg-[#FAF9F6] text-sm text-[#0B253A] focus:outline-none focus:border-[#0E4D7A]"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="checkInDate" className="block text-xs font-semibold text-[#0B253A] mb-1.5">
                        Check-in Date <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="checkInDate"
                        type="date"
                        required
                        value={form.checkInDate}
                        onChange={(e) => updateField('checkInDate', e.target.value)}
                        className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#D4C5A9] bg-[#FAF9F6] text-sm text-[#0B253A] focus:outline-none focus:border-[#0E4D7A]"
                      />
                      {errors.checkInDate && (
                        <p className="mt-1 text-xs text-red-600">{errors.checkInDate}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="checkOutDate" className="block text-xs font-semibold text-[#0B253A] mb-1.5">
                        Check-out Date <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="checkOutDate"
                        type="date"
                        required
                        value={form.checkOutDate}
                        onChange={(e) => updateField('checkOutDate', e.target.value)}
                        className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#D4C5A9] bg-[#FAF9F6] text-sm text-[#0B253A] focus:outline-none focus:border-[#0E4D7A]"
                      />
                      {errors.checkOutDate && (
                        <p className="mt-1 text-xs text-red-600">{errors.checkOutDate}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="guests" className="block text-xs font-semibold text-[#0B253A] mb-1.5">
                        Number of Guests <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="guests"
                        type="number"
                        min={1}
                        max={20}
                        required
                        value={form.guests}
                        onChange={(e) => updateField('guests', e.target.value)}
                        className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#D4C5A9] bg-[#FAF9F6] text-sm text-[#0B253A] tabular-nums focus:outline-none focus:border-[#0E4D7A]"
                      />
                      {errors.guests && (
                        <p className="mt-1 text-xs text-red-600">{errors.guests}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="roomPreference" className="block text-xs font-semibold text-[#0B253A] mb-1.5">
                        Room Preference <span className="text-red-600">*</span>
                      </label>
                      <select
                        id="roomPreference"
                        value={form.roomPreference}
                        onChange={(e) => updateField('roomPreference', e.target.value)}
                        className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#D4C5A9] bg-[#FAF9F6] text-sm text-[#0B253A] focus:outline-none focus:border-[#0E4D7A]"
                      >
                        {ROOM_CATEGORIES.map((room) => (
                          <option key={room.id} value={room.name}>
                            {room.name} ({room.priceDisplay} / night)
                          </option>
                        ))}
                      </select>
                      {errors.roomPreference && (
                        <p className="mt-1 text-xs text-red-600">{errors.roomPreference}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-semibold text-[#0B253A] mb-1.5">
                      Message <span className="text-red-600">*</span>
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      required
                      maxLength={1500}
                      value={form.message}
                      onChange={(e) => updateField('message', e.target.value)}
                      placeholder="Share your stay requirements, number of rooms needed, or meal/event questions..."
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4C5A9] bg-[#FAF9F6] text-sm text-[#0B253A] focus:outline-none focus:border-[#0E4D7A]"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <p className="text-xs text-[#52606D]">
                      Advance payment is required for confirmed bookings.
                    </p>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#0E4D7A] hover:bg-[#082F4D] disabled:opacity-60 text-white text-sm font-semibold transition-colors"
                    >
                      {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                      <span>{submitting ? 'Submitting Enquiry...' : 'Submit Stay Enquiry'}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

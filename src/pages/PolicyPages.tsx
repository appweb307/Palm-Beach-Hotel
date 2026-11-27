import React from 'react';
import {HOTEL_INFO, buildWhatsAppBookingUrl} from '../data/hotel.ts';
import {Breadcrumbs} from '../components/Breadcrumbs.tsx';
import {WhatsAppIcon} from '../components/Icons.tsx';

function PolicyShell({
  title,
  breadcrumbName,
  path,
  children,
}: {
  title: string;
  breadcrumbName: string;
  path: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-[#FAF9F6]">
      <section className="bg-[#0B253A] text-white py-12 lg:py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            light
            items={[
              {name: 'Home', path: '/'},
              {name: breadcrumbName, path},
            ]}
          />
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold text-white">
            {title}
          </h1>
          <p className="mt-2 text-sm text-[#CBD5E1]">{HOTEL_INFO.fullTitle}</p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-[#E4DFD5] rounded-2xl p-7 sm:p-10 space-y-6 text-sm sm:text-base text-[#334E68] leading-relaxed">
            {children}
            <div className="pt-6 border-t border-[#EFECE4] flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs text-[#52606D]">
                Questions? Email{' '}
                <a
                  href={`mailto:${HOTEL_INFO.email}`}
                  className="text-[#0E4D7A] font-semibold hover:underline"
                >
                  {HOTEL_INFO.email}
                </a>
              </div>
              <a
                href={buildWhatsAppBookingUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0F7A6E] text-white text-xs font-semibold"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp Booking</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function PrivacyPolicyPage() {
  return (
    <PolicyShell title="Privacy Policy" breadcrumbName="Privacy Policy" path="/privacy-policy">
      <p>
        Palm Beach Hotel, Visakhapatnam (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;the Hotel&rdquo;) respects the privacy of visitors browsing our website and guests submitting accommodation enquiries.
      </p>
      <h2 className="font-serif text-2xl font-semibold text-[#0B253A]">
        1. Information Collected Through Enquiry Forms
      </h2>
      <p>
        When you submit an enquiry on our Contact Us page, we collect the details you provide—such as your guest name, email address, intended check-in and check-out dates, guest count, room preference, and message—solely to respond to your room availability or event enquiry.
      </p>
      <h2 className="font-serif text-2xl font-semibold text-[#0B253A]">
        2. WhatsApp Booking &amp; Live Chat
      </h2>
      <p>
        Clicking any &ldquo;WhatsApp Booking&rdquo; button redirects you to WhatsApp to communicate directly with our reservation desk. Optional live chat on our website is powered by Tawk.to to assist visitors with immediate stay questions. Any information shared in WhatsApp or live chat is subject to the respective service&apos;s privacy terms in addition to our hospitality confidentiality standards.
      </p>
      <h2 className="font-serif text-2xl font-semibold text-[#0B253A]">
        3. Data Retention &amp; Contact
      </h2>
      <p>
        We do not sell or rent guest contact information to third-party marketers. To request updates or deletion of an enquiry submitted through this website, email us at{' '}
        <a href={`mailto:${HOTEL_INFO.email}`} className="text-[#0E4D7A] underline">
          {HOTEL_INFO.email}
        </a>
        .
      </p>
    </PolicyShell>
  );
}

export function TermsPage() {
  return (
    <PolicyShell
      title="Terms & Conditions"
      breadcrumbName="Terms & Conditions"
      path="/terms-and-conditions"
    >
      <p>
        These Terms &amp; Conditions govern room enquiries, reservations, and stays at {HOTEL_INFO.fullTitle}, located at {HOTEL_INFO.address.full}
      </p>
      <h2 className="font-serif text-2xl font-semibold text-[#0B253A]">
        1. Reservation Enquiries &amp; Advance Payment
      </h2>
      <p>
        Submitting a contact form or opening a WhatsApp Booking conversation constitutes an availability enquiry rather than a confirmed reservation. Booking will not be confirmed without advance payment as advised by the Palm Beach Hotel reservation desk.
      </p>
      <h2 className="font-serif text-2xl font-semibold text-[#0B253A]">
        2. Same-Day Availability &amp; Tariffs
      </h2>
      <p>
        Same-day room availability cannot be guaranteed and remains subject to front-desk inventory verification. Published starting tariffs (including applicable tax notes and meal plans per category) are subject to seasonal or tax revisions communicated at the time of booking confirmation.
      </p>
      <h2 className="font-serif text-2xl font-semibold text-[#0B253A]">
        3. Check-In Verification &amp; Guest Conduct
      </h2>
      <p>
        All guests are required to present valid government-issued photo identification upon arrival in accordance with Indian hospitality regulations. Guests are expected to observe property quiet hours, pool safety guidelines, and respectful conduct across shared coastal lawns and dining venues.
      </p>
    </PolicyShell>
  );
}

export function CancellationPolicyPage() {
  return (
    <PolicyShell
      title="Cancellation Policy"
      breadcrumbName="Cancellation Policy"
      path="/cancellation-policy"
    >
      <p>
        We aim to keep reservation modifications and cancellations transparent for guests planning stays at Palm Beach Hotel, Visakhapatnam.
      </p>
      <h2 className="font-serif text-2xl font-semibold text-[#0B253A]">
        1. Requesting a Cancellation or Date Change
      </h2>
      <p>
        All cancellation or rescheduling requests must be communicated in writing using your registered booking reference via email at{' '}
        <a href={`mailto:${HOTEL_INFO.email}`} className="text-[#0E4D7A] underline">
          {HOTEL_INFO.email}
        </a>{' '}
        or through our official WhatsApp Booking desk.
      </p>
      <h2 className="font-serif text-2xl font-semibold text-[#0B253A]">
        2. Advance Payments &amp; Applicable Terms
      </h2>
      <p>
        Because confirmed bookings require advance payment, refund eligibility or date-adjustment credits depend on the notice window, room category, and seasonal tariff terms stated in your confirmation summary issued at the time of booking.
      </p>
      <h2 className="font-serif text-2xl font-semibold text-[#0B253A]">
        3. Early Departure or No-Show
      </h2>
      <p>
        In the event of a no-show without prior intimation or shortened stays after check-in, retention charges may apply in line with the confirmation terms shared prior to advance payment.
      </p>
    </PolicyShell>
  );
}

import { Link, useLocation, Navigate } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";
import JsonLd from "@/components/base/JsonLd";
import { TIME_SLOTS } from "@/pages/booking/components/DateTimePicker";
import type { BookingService, BookingDetails } from "@/pages/booking/components/types";

interface ConfirmationState {
  service: BookingService;
  date: string;
  time: string;
  details: BookingDetails;
  confirmationNumber?: string;
  customerEmailSent?: boolean;
  businessEmailSent?: boolean;
}

function formatDate(dateStr: string) {
  const [y, m, d] = dateStr.split("-");
  const date = new Date(Number(y), Number(m) - 1, Number(d));
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

const confirmationPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Booking Confirmed — Grass Crown Landscaping LLC",
  "description": "Your landscaping service booking with Grass Crown Landscaping LLC in Cicero, NY has been confirmed. Review your appointment details here.",
  "url": "https://grasscrownlandscaping.com/booking/confirmation",
  "isPartOf": {
    "@type": "WebSite",
    "name": "Grass Crown Landscaping LLC",
    "url": "https://grasscrownlandscaping.com",
    "description": "Premium landscaping services in Cicero, NY. Mowing, trimming, mulch, cleanups and more.",
    "inLanguage": "en-US"
  },
  "inLanguage": "en-US"
};

export default function BookingConfirmation() {
  const location = useLocation();
  const state = location.state as ConfirmationState | null;

  if (!state || !state.service || !state.date || !state.time || !state.details) {
    return <Navigate to="/booking" replace />;
  }

  const { service, date, time, details } = state;
  const timeLabel = TIME_SLOTS.find((s) => s.value === time)?.label || time;
  const sizeLabel = details.propertySize
    ? details.propertySize.replace(/-/g, " ")
    : "";

  const confirmNumber = state.confirmationNumber
    || `GCL-${date.replace(/-/g, "")}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;

  const emailMessage = state.customerEmailSent
    ? `A confirmation email has been sent to <strong>${details.email}</strong>.`
    : "We have your booking details. A confirmation will be sent shortly.";

  return (
    <div className="min-h-screen bg-background-50">
      <JsonLd data={confirmationPageSchema} />
      <Navbar />
      <main>
        <section className="py-16 md:py-28">
          <div className="container max-w-3xl">
            {/* Success Banner */}
            <div className="text-center mb-10 md:mb-14">
              <div className="w-16 h-16 md:w-20 md:h-20 mx-auto mb-5 md:mb-6 flex items-center justify-center border-2 border-primary-500 text-primary-500">
                <i className="ri-check-double-line text-2xl md:text-3xl" />
              </div>
              <div className="label-cinzel mb-3">Payment Successful</div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 font-display">
                Booking{" "}
                <span className="text-gold-gradient">Confirmed</span>
              </h1>
              <div className="ornament-divider max-w-[200px] mx-auto mb-5">
                <span>◆</span>
              </div>
              <p
                className="max-w-lg mx-auto text-sm md:text-base text-foreground-400 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: emailMessage }}
              />
              <div className="mt-4 inline-block px-5 py-2 bg-primary-500/10 border border-primary-500/20">
                <span className="text-xs text-foreground-500 tracking-wider uppercase">Confirmation</span>
                <p className="text-sm font-semibold text-primary-500 font-cinzel mt-0.5">
                  {confirmNumber}
                </p>
              </div>
            </div>

            {/* Appointment Summary */}
            <div className="p-6 md:p-8 lg:p-10 bg-background-100/30 border border-background-300/30 flex flex-col gap-6">
              <h2 className="text-lg md:text-xl font-semibold text-foreground-100 font-display text-center">
                Appointment Summary
              </h2>

              {/* Service */}
              <div className="p-5 bg-background-50/50 border border-background-300/20">
                <h3 className="label-cinzel mb-3">Service</h3>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 flex items-center justify-center flex-shrink-0 text-primary-500">
                    <i className={`${service.icon} text-xl`} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground-100 font-display">
                      {service.name}
                    </p>
                    <p className="text-xs text-foreground-500 mt-0.5 leading-relaxed">
                      {service.description}
                    </p>
                    <p className="text-sm font-semibold text-primary-500 font-cinzel mt-2">
                      {service.price !== null ? `$${service.price}+` : "Custom Quote"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Date & Time */}
              <div className="p-5 bg-background-50/50 border border-background-300/20">
                <h3 className="label-cinzel mb-3">Date & Time</h3>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 flex items-center justify-center flex-shrink-0 text-primary-500">
                    <i className="ri-calendar-event-line text-xl" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground-100">
                      {formatDate(date)}
                    </p>
                    <p className="text-xs text-foreground-500 mt-1">
                      Scheduled arrival: <span className="text-foreground-300">{timeLabel}</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Property Details */}
              <div className="p-5 bg-background-50/50 border border-background-300/20">
                <h3 className="label-cinzel mb-3">Property & Contact</h3>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 flex items-center justify-center flex-shrink-0 text-primary-500">
                    <i className="ri-home-4-line text-xl" />
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-sm font-semibold text-foreground-100">
                      {details.address}
                    </p>
                    <p className="text-xs text-foreground-500">
                      {details.city}{details.zip ? `, NY ${details.zip}` : ""}
                    </p>
                    <p className="text-xs text-foreground-500">
                      <i className="ri-mail-line mr-1 align-middle" />
                      {details.email}
                    </p>
                    {sizeLabel && (
                      <p className="text-xs text-foreground-500">
                        Property size: <span className="text-foreground-400 capitalize">{sizeLabel}</span>
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Job Description */}
              {details.jobDescription && (
                <div className="p-5 bg-background-50/50 border border-background-300/20">
                  <h3 className="label-cinzel mb-3">Job Description</h3>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 flex items-center justify-center flex-shrink-0 text-primary-500">
                      <i className="ri-file-list-3-line text-xl" />
                    </div>
                    <p className="text-sm text-foreground-300 leading-relaxed">
                      {details.jobDescription}
                    </p>
                  </div>
                </div>
              )}

              {/* Access Notes */}
              {details.accessNotes && (
                <div className="p-5 bg-background-50/50 border border-background-300/20">
                  <h3 className="label-cinzel mb-3">Access Notes</h3>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 flex items-center justify-center flex-shrink-0 text-primary-500">
                      <i className="ri-door-open-line text-xl" />
                    </div>
                    <p className="text-sm text-foreground-300 leading-relaxed">
                      {details.accessNotes}
                    </p>
                  </div>
                </div>
              )}

              {/* What's Next */}
              <div className="border-t border-background-300/30 pt-5">
                <div className="flex items-start gap-3 p-5 bg-primary-500/5 border border-primary-500/15">
                  <div className="w-5 h-5 flex items-center justify-center flex-shrink-0 mt-0.5 text-primary-500">
                    <i className="ri-information-line" />
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm font-semibold text-foreground-200 font-display">
                      What happens next?
                    </p>
                    <ol className="text-xs text-foreground-400 space-y-1.5">
                      <li className="flex items-start gap-2">
                        <span className="text-primary-500 font-cinzel text-xs mt-px">1.</span>
                        You'll receive a confirmation email with all these details within a few minutes.
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary-500 font-cinzel text-xs mt-px">2.</span>
                        Our crew will arrive at the scheduled time on {formatDate(date)}. No need to be home — just make sure we have access.
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary-500 font-cinzel text-xs mt-px">3.</span>
                        If anything changes, reply to your confirmation email or call us to reschedule at no extra charge.
                      </li>
                    </ol>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <Link
                  to="/booking"
                  className="btn-gold-outline w-full sm:w-auto flex items-center justify-center gap-2 cursor-pointer"
                >
                  <i className="ri-calendar-line" />
                  Book Another Service
                </Link>
                <Link
                  to="/"
                  className="btn-gold w-full sm:w-auto flex items-center justify-center gap-2 cursor-pointer"
                >
                  <i className="ri-home-3-line" />
                  Back to Home
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
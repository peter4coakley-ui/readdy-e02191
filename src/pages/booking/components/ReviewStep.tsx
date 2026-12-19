import type { BookingService, BookingDetails } from "./types";
import { TIME_SLOTS } from "./DateTimePicker";

interface ReviewStepProps {
  service: BookingService;
  date: string;
  time: string;
  details: BookingDetails;
  onBack: () => void;
  onPay: () => void;
  isSubmitting?: boolean;
  submitError?: string | null;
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

export default function ReviewStep({
  service,
  date,
  time,
  details,
  onBack,
  onPay,
  isSubmitting = false,
  submitError = null,
}: ReviewStepProps) {
  const timeLabel = TIME_SLOTS.find((s) => s.value === time)?.label || time;

  return (
    <div className="flex flex-col gap-6">
      <div className="text-center">
        <div className="label-cinzel mb-3">Step 4</div>
        <h2 className="text-2xl md:text-3xl font-bold mb-3 font-display">
          Review &{" "}
          <span className="text-gold-gradient">Confirm</span>
        </h2>
        <div className="ornament-divider max-w-[180px] mx-auto mb-4">
          <span>◆</span>
        </div>
        <p className="max-w-lg mx-auto text-sm text-foreground-400 leading-relaxed">
          Take a quick look over everything. When you're ready, proceed to secure payment to lock in your booking.
        </p>
      </div>

      <div className="max-w-2xl mx-auto w-full">
        <div className="p-6 md:p-8 bg-background-100/30 border border-background-300/30 flex flex-col gap-6">
          {/* Service Summary */}
          <div>
            <h3 className="label-cinzel mb-3">Service</h3>
            <div className="flex items-start gap-4 p-4 bg-background-50/50 border border-background-300/20">
              <div className="w-10 h-10 flex items-center justify-center flex-shrink-0 text-primary-500">
                <i className={`${service.icon} text-xl`} />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground-100 font-display">
                  {service.name}
                </p>
                <p className="text-xs text-foreground-500 mt-0.5">{service.description}</p>
                <p className="text-sm font-semibold text-primary-500 font-cinzel mt-2">
                  {service.price !== null ? `$${service.price}+` : "Custom Quote"}
                </p>
              </div>
            </div>
          </div>

          {/* Date & Time Summary */}
          <div>
            <h3 className="label-cinzel mb-3">Date & Time</h3>
            <div className="flex items-center gap-4 p-4 bg-background-50/50 border border-background-300/20">
              <div className="w-10 h-10 flex items-center justify-center flex-shrink-0 text-primary-500">
                <i className="ri-calendar-event-line text-xl" />
              </div>
              <div>
                <p className="text-sm text-foreground-200">{formatDate(date)}</p>
                <p className="text-xs text-foreground-500 mt-0.5">Arrival window: {timeLabel}</p>
              </div>
            </div>
          </div>

          {/* Property Summary */}
          <div>
            <h3 className="label-cinzel mb-3">Property & Contact</h3>
            <div className="flex items-start gap-4 p-4 bg-background-50/50 border border-background-300/20">
              <div className="w-10 h-10 flex items-center justify-center flex-shrink-0 text-primary-500">
                <i className="ri-home-4-line text-xl" />
              </div>
              <div>
                <p className="text-sm text-foreground-200">
                  {details.address}{details.city ? `, ${details.city}` : ""}{details.zip ? ` ${details.zip}` : ""}
                </p>
                <p className="text-xs text-foreground-500 mt-1">
                  <i className="ri-mail-line mr-1 align-middle" />
                  {details.email}
                </p>
                {details.propertySize && (
                  <p className="text-xs text-foreground-500 mt-0.5">
                    Approx. {details.propertySize.replace(/-/g, " ")}
                  </p>
                )}
                {details.jobDescription && (
                  <p className="text-xs text-foreground-400 mt-2 italic">
                    "{details.jobDescription.length > 120
                      ? details.jobDescription.slice(0, 120) + "..."
                      : details.jobDescription}"
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Payment Info */}
          <div className="border-t border-background-300/30 pt-5">
            <div className="flex items-start gap-3 p-4 bg-primary-500/5 border border-primary-500/15">
              <div className="w-5 h-5 flex items-center justify-center flex-shrink-0 mt-0.5 text-primary-500">
                <i className="ri-shield-check-line" />
              </div>
              <div>
                <p className="text-xs text-foreground-400 leading-relaxed">
                  Payment is processed securely via Stripe. Your card is charged only after service confirmation. You'll receive a booking confirmation by email.
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
            <button
              onClick={onBack}
              disabled={isSubmitting}
              className={`btn-gold-outline w-full sm:w-auto order-2 sm:order-1 cursor-pointer ${isSubmitting ? "opacity-50 cursor-not-allowed" : ""}`}
            >
              <i className="ri-arrow-left-line" />
              Back
            </button>
            <button
              onClick={onPay}
              disabled={isSubmitting}
              className={`btn-gold w-full sm:w-auto flex-1 order-1 sm:order-2 flex items-center justify-center gap-2 cursor-pointer ${isSubmitting ? "opacity-70 cursor-not-allowed" : ""}`}
            >
              {isSubmitting ? (
                <>
                  <i className="ri-loader-4-line animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <i className="ri-bank-card-line" />
                  Proceed to Payment
                </>
              )}
            </button>
          </div>

          {/* Error Message */}
          {submitError && (
            <div className="flex items-start gap-3 p-4 bg-red-500/10 border border-red-500/20">
              <div className="w-5 h-5 flex items-center justify-center flex-shrink-0 mt-0.5 text-red-500">
                <i className="ri-error-warning-line" />
              </div>
              <p className="text-sm text-red-400 leading-relaxed">{submitError}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
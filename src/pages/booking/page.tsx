import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";
import JsonLd from "@/components/base/JsonLd";
import ServiceSelector, { services } from "./components/ServiceSelector";
import DateTimePicker from "./components/DateTimePicker";
import DetailsForm from "./components/DetailsForm";
import ReviewStep from "./components/ReviewStep";
import { supabase } from "@/lib/supabase";
import type { BookingService, BookingDetails, BookingStep } from "./components/types";

const initialDetails: BookingDetails = {
  email: "",
  address: "",
  city: "",
  zip: "",
  propertySize: "",
  jobDescription: "",
  accessNotes: "",
};

const stepLabels: { key: BookingStep; label: string }[] = [
  { key: "service", label: "Service" },
  { key: "datetime", label: "Date & Time" },
  { key: "details", label: "Details" },
  { key: "review", label: "Confirm" },
];

const bookingPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Book a Landscaping Service — Grass Crown Landscaping LLC",
  "description": "Book your landscaping service online with Grass Crown Landscaping LLC in Cicero, NY. Select your service, pick a date, and pay securely.",
  "url": "https://grasscrownlandscaping.com/booking",
  "isPartOf": {
    "@type": "WebSite",
    "name": "Grass Crown Landscaping LLC",
    "url": "https://grasscrownlandscaping.com",
    "description": "Premium landscaping services in Cicero, NY. Mowing, trimming, mulch, cleanups and more.",
    "inLanguage": "en-US"
  },
  "about": {
    "@type": "LandscapeService",
    "name": "Grass Crown Landscaping LLC",
    "url": "https://grasscrownlandscaping.com"
  },
  "inLanguage": "en-US"
};

export default function Booking() {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Book Lawn & Landscaping Service | Grass Crown Landscaping LLC";
  }, []);

  const [step, setStep] = useState<BookingStep>("service");
  const [selectedService, setSelectedService] = useState<BookingService | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [details, setDetails] = useState<BookingDetails>(initialDetails);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const currentStepIndex = stepLabels.findIndex((s) => s.key === step);

  const canProceedService = selectedService !== null;
  const canProceedDateTime = selectedDate !== null && selectedTime !== null;
  const canProceedDetails = details.email.trim() !== "" && details.address.trim() !== "" && details.city.trim() !== "" && details.jobDescription.trim() !== "";

  const handleNext = () => {
    if (step === "service" && canProceedService) setStep("datetime");
    else if (step === "datetime" && canProceedDateTime) setStep("details");
    else if (step === "details" && canProceedDetails) setStep("review");
  };

  const handleBack = () => {
    if (step === "datetime") setStep("service");
    else if (step === "details") setStep("datetime");
    else if (step === "review") setStep("details");
  };

  const handlePay = async () => {
    if (!selectedService || !selectedDate || !selectedTime) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const { data, error } = await supabase.functions.invoke("booking-confirmation", {
        body: {
          service: selectedService,
          date: selectedDate,
          time: selectedTime,
          details,
        },
      });

      if (error || !data?.success) {
        const errMsg = error?.message || data?.error || "Something went wrong. Please try again.";
        setSubmitError(errMsg);
        setIsSubmitting(false);
        return;
      }

      navigate("/booking/confirmation", {
        state: {
          service: selectedService,
          date: selectedDate,
          time: selectedTime,
          details,
          confirmationNumber: data.confirmationNumber,
          customerEmailSent: data.customerEmailSent,
          businessEmailSent: data.businessEmailSent,
        },
      });
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Failed to process booking. Please try again.");
      setIsSubmitting(false);
    }
  };

  const getNextDisabled = (): boolean => {
    if (step === "service") return !canProceedService;
    if (step === "datetime") return !canProceedDateTime;
    if (step === "details") return !canProceedDetails;
    return false;
  };

  return (
    <div className="min-h-screen bg-background-50">
      <JsonLd data={bookingPageSchema} />
      <Navbar />
      <main>
        {/* Header */}
        <div className="container pt-28 md:pt-32 pb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-foreground-400 hover:text-primary-500 transition-colors duration-200"
          >
            <i className="ri-arrow-left-line" />
            Back to Homepage
          </Link>
        </div>

        <section className="pb-16 md:pb-28">
          <div className="container">
            {/* Step Indicator */}
            <div className="flex items-center justify-center gap-1 md:gap-2 mb-12 md:mb-16">
              {stepLabels.map((s, idx) => {
                const isActive = idx === currentStepIndex;
                const isCompleted = idx < currentStepIndex;
                return (
                  <div key={s.key} className="flex items-center gap-1 md:gap-2">
                    <button
                      onClick={() => {
                        if (isCompleted || (idx === 0)) setStep(s.key);
                      }}
                      className={`flex items-center gap-2 px-3 md:px-4 py-2 text-xs md:text-sm transition-all duration-300 ${
                        isActive
                          ? "bg-primary-500 text-background-50 font-semibold"
                          : isCompleted
                          ? "bg-primary-500/20 text-primary-500 cursor-pointer hover:bg-primary-500/30"
                          : "bg-background-100/50 text-foreground-600 border border-background-300/30"
                      } ${isCompleted || idx === 0 ? "cursor-pointer" : "cursor-default"}`}
                    >
                      {isCompleted ? (
                        <i className="ri-check-line text-xs" />
                      ) : (
                        <span className="text-xs font-cinzel">{idx + 1}</span>
                      )}
                      <span className="hidden sm:inline font-cinzel">{s.label}</span>
                    </button>
                    {idx < stepLabels.length - 1 && (
                      <div
                        className={`w-6 md:w-10 h-px transition-colors duration-300 ${
                          idx < currentStepIndex ? "bg-primary-500/50" : "bg-background-300/30"
                        }`}
                      />
                    )}
                  </div>
                );
              })}
            </div>

            {/* Step Content */}
            {step === "service" && (
              <ServiceSelector
                selected={selectedService}
                onSelect={setSelectedService}
              />
            )}

            {step === "datetime" && (
              <DateTimePicker
                selectedDate={selectedDate}
                selectedTime={selectedTime}
                onDateSelect={setSelectedDate}
                onTimeSelect={setSelectedTime}
              />
            )}

            {step === "details" && (
              <DetailsForm
                details={details}
                onChange={setDetails}
              />
            )}

            {step === "review" && selectedService && selectedDate && selectedTime && (
              <ReviewStep
                service={selectedService}
                date={selectedDate}
                time={selectedTime}
                details={details}
                onBack={handleBack}
                onPay={handlePay}
                isSubmitting={isSubmitting}
                submitError={submitError}
              />
            )}

            {/* Navigation Buttons */}
            {step !== "review" && (
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-10">
                {step !== "service" && (
                  <button
                    onClick={handleBack}
                    className="btn-gold-outline w-full sm:w-auto cursor-pointer"
                  >
                    <i className="ri-arrow-left-line" />
                    Back
                  </button>
                )}
                <button
                  onClick={handleNext}
                  disabled={getNextDisabled()}
                  className={`btn-gold w-full sm:w-auto flex items-center justify-center gap-2 cursor-pointer ${
                    getNextDisabled() ? "opacity-50 cursor-not-allowed" : ""
                  }`}
                >
                  Continue
                  <i className="ri-arrow-right-line" />
                </button>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
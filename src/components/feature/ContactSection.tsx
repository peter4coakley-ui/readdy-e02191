import { useEffect, useRef, useState } from "react";

interface FormDataState {
  name: string;
  phone: string;
  email: string;
  contactPreference: string;
  address: string;
  propertyType: string;
  propertySize: string;
  referralSource: string;
  services: string[];
  frequency: string;
  urgency: string;
  hasFence: string;
  hasGate: string;
  hasPets: string;
  obstacles: string;
  bestContactTime: string;
  message: string;
}

const initialFormData: FormDataState = {
  name: "",
  phone: "",
  email: "",
  contactPreference: "",
  address: "",
  propertyType: "",
  propertySize: "",
  referralSource: "",
  services: [],
  frequency: "",
  urgency: "",
  hasFence: "",
  hasGate: "",
  hasPets: "",
  obstacles: "",
  bestContactTime: "",
  message: "",
};

const serviceCheckboxes = [
  { value: "lawn-mowing", label: "Lawn Mowing" },
  { value: "trimming-edging", label: "Trimming & Edging" },
  { value: "blowing-cleanup", label: "Blowing & Cleanup" },
  { value: "mulch-installation", label: "Mulch Installation" },
  { value: "seasonal-cleanup", label: "Seasonal Cleanup" },
  { value: "leaf-removal", label: "Leaf Removal" },
  { value: "hedge-trimming", label: "Hedge & Shrub Trimming" },
  { value: "other", label: "Other / Custom Work" },
];

const whyChoose = [
  "Free, no-obligation estimates",
  "Prompt response within 24 hours",
  "Flexible scheduling options",
  "Consistent crew — same team every visit",
];

interface InputFieldProps {
  label: string;
  required?: boolean;
  type?: string;
  name: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const InputField = ({ label, required, ...props }: InputFieldProps) => (
  <div className="flex flex-col gap-1.5">
    <label className="label-cinzel">
      {label}{required && <span className="text-primary-500 ml-0.5">*</span>}
    </label>
    <input {...props} className="dark-input w-full px-3 md:px-4 py-3" required={required} />
  </div>
);

interface SelectFieldProps {
  label: string;
  required?: boolean;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: { value: string; label: string }[];
}

const SelectField = ({ label, required, name, value, onChange, options }: SelectFieldProps) => (
  <div className="flex flex-col gap-1.5">
    <label className="label-cinzel">
      {label}{required && <span className="text-primary-500 ml-0.5">*</span>}
    </label>
    <select
      name={name}
      value={value}
      onChange={onChange}
      required={required}
      className="dark-input w-full px-3 md:px-4 py-3 appearance-none cursor-pointer"
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value} disabled={opt.value === ""}>
          {opt.label}
        </option>
      ))}
    </select>
  </div>
);

interface RadioGroupProps {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}

const RadioGroup = ({ label, name, value, onChange, options }: RadioGroupProps) => (
  <div className="flex flex-col gap-2">
    <span className="label-cinzel">{label}</span>
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <label
          key={opt.value}
          className={`px-3 md:px-4 py-2 text-xs md:text-sm border cursor-pointer transition-all duration-200 ${
            value === opt.value
              ? "border-primary-500 bg-primary-500/10 text-primary-500"
              : "border-background-300 text-foreground-400 hover:border-foreground-500"
          }`}
        >
          <input
            type="radio"
            name={name}
            value={opt.value}
            checked={value === opt.value}
            onChange={() => onChange(opt.value)}
            className="sr-only"
          />
          {opt.label}
        </label>
      ))}
    </div>
  </div>
);

function SectionHeader({ number, title, subtitle }: { number: number; title: string; subtitle: string }) {
  return (
    <div className="flex items-center gap-3 md:gap-4 mb-2">
      <div className="w-8 h-8 md:w-9 md:h-9 flex items-center justify-center flex-shrink-0 border-2 border-primary-500 text-primary-500 text-xs font-semibold font-cinzel">
        {number}
      </div>
      <div>
        <h3 className="text-base md:text-lg font-semibold text-foreground-100 font-display leading-tight">
          {title}
        </h3>
        <p className="text-xs md:text-sm text-foreground-500">{subtitle}</p>
      </div>
    </div>
  );
}

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle"
  );
  const [formData, setFormData] = useState<FormDataState>(initialFormData);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll(".reveal");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const toggleService = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.includes(value)
        ? prev.services.filter((s) => s !== value)
        : [...prev.services, value],
    }));
  };

  const updateField = (field: keyof FormDataState, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    // Validate services - checkboxes don't have native required validation
    if (formData.services.length === 0) {
      setFormStatus("error");
      return;
    }

    // Honeypot check - if filled, it's a bot
    const honeypotEl = form.querySelector('[name="company_alt"]') as HTMLInputElement;
    if (honeypotEl && honeypotEl.value.trim() !== "") {
      setFormStatus("success");
      return;
    }

    setFormStatus("submitting");

    // Build URL-encoded body from form data
    const formDataObj = new FormData(form);
    const urlEncoded = new URLSearchParams();
    formDataObj.forEach((value, key) => {
      urlEncoded.append(key, value.toString());
    });

    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: urlEncoded.toString(),
      });

      if (response.ok) {
        setFormStatus("success");
        setFormData(initialFormData);
      } else {
        const responseText = await response.text();
        console.error("Form submission error:", response.status, responseText);
        setFormStatus("error");
      }
    } catch (err) {
      console.error("Form submission failed:", err);
      setFormStatus("error");
    }
  };

  return (
    <section id="contact" ref={sectionRef} className="py-16 md:py-28 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-primary-500/20" />
      <div className="absolute left-0 top-0 bottom-0 w-1/3 bg-primary-500/[0.03]" />

      <div className="container relative z-10">
        <div className="text-center mb-12 md:mb-20 reveal">
          <div className="label-cinzel mb-4">Get In Touch</div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 font-display">
            Request Your{" "}
            <span className="text-gold-gradient">Free Estimate</span>
          </h2>
          <div className="ornament-divider max-w-xs mx-auto mb-6">
            <span>◆</span>
          </div>
          <p className="max-w-xl mx-auto text-sm md:text-base text-foreground-400 leading-relaxed">
            Ready to give your property the crown it deserves? Fill out the form below and we'll craft a personalized estimate tailored to your needs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 md:gap-8 items-start">
          {/* Left sidebar info */}
          <div className="lg:col-span-2 flex flex-col gap-4 md:gap-6">
            <div className="reveal p-6 md:p-8 bg-background-100/30 border border-background-300/30">
              <h3 className="text-lg md:text-xl font-semibold mb-4 md:mb-6 text-foreground-100 font-display">
                Contact Information
              </h3>
              <div className="flex flex-col gap-4 md:gap-5">
                <div className="flex items-start gap-3 md:gap-4">
                  <div className="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center flex-shrink-0 mt-0.5 border border-primary-500/30 text-primary-500">
                    <i className="ri-map-pin-line text-sm" />
                  </div>
                  <div>
                    <div className="label-cinzel mb-1">Location</div>
                    <p className="text-sm text-foreground-400">
                      Cicero, NY 13039
                      <br />
                      Serving Central New York
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 md:gap-4">
                  <div className="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center flex-shrink-0 mt-0.5 border border-primary-500/30 text-primary-500">
                    <i className="ri-facebook-line text-sm" />
                  </div>
                  <div>
                    <div className="label-cinzel mb-1">Social Media</div>
                    <a
                      href="https://www.facebook.com/profile.php?id=61590678157366"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-primary-500 hover:text-primary-400 transition-colors duration-200"
                    >
                      Grass Crown Landscaping
                    </a>
                    <p className="text-xs text-foreground-500 mt-0.5">
                      Follow us on Facebook
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 md:gap-4">
                  <div className="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center flex-shrink-0 mt-0.5 border border-primary-500/30 text-primary-500">
                    <i className="ri-time-line text-sm" />
                  </div>
                  <div>
                    <div className="label-cinzel mb-1">Hours</div>
                    <p className="text-sm text-foreground-400">
                      Monday – Saturday
                      <br />
                      7:00 AM – 7:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="reveal p-6 md:p-8 bg-background-100/30 border border-background-300/30">
              <h3 className="text-base md:text-lg font-semibold mb-4 md:mb-5 text-foreground-100 font-display">
                Why Grass Crown?
              </h3>
              <div className="flex flex-col gap-3">
                {whyChoose.map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <i className="ri-check-line text-primary-500 flex-shrink-0" />
                    <span className="text-sm text-foreground-400">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="reveal p-6 md:p-8 bg-primary-500/5 border border-primary-500/15">
              <div className="flex items-start gap-3 md:gap-4">
                <div className="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center flex-shrink-0 text-primary-500">
                  <i className="ri-information-line text-sm" />
                </div>
                <div>
                  <div className="label-cinzel mb-1">What happens next?</div>
                  <ol className="text-sm text-foreground-400 space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="text-primary-500 font-cinzel text-xs mt-0.5">1.</span>
                      We review your request within 24 hours
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary-500 font-cinzel text-xs mt-0.5">2.</span>
                      We reach out to clarify any details
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary-500 font-cinzel text-xs mt-0.5">3.</span>
                      You receive a detailed, no-obligation estimate
                    </li>
                  </ol>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="reveal lg:col-span-3">
            <div className="p-6 md:p-8 lg:p-10 bg-background-100/30 border border-background-300/30">
              <form
                onSubmit={handleSubmit}
                action="https://readdy.ai/api/form/d8u0mtkuatl81q3tfqkg"
                method="POST"
                data-readdy-form
                className="flex flex-col gap-6 md:gap-8"
              >
                {/* Honeypot field */}
                <div className="honeypot-field">
                  <input
                    type="text"
                    name="company_alt"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    defaultValue=""
                  />
                </div>

                {/* Section 1: Contact Information */}
                <div className="flex flex-col gap-4 md:gap-5">
                  <SectionHeader
                    number={1}
                    title="Your Contact Information"
                    subtitle="So we know who to reach and how to get back to you."
                  />

                  <InputField
                    label="Full Name"
                    required
                    type="text"
                    name="name"
                    placeholder="John Smith"
                    value={formData.name}
                    onChange={(e) => updateField("name", e.target.value)}
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <InputField
                      label="Phone Number"
                      required
                      type="tel"
                      name="phone"
                      placeholder="(315) 555-0000"
                      value={formData.phone}
                      onChange={(e) => updateField("phone", e.target.value)}
                    />
                    <InputField
                      label="Email Address"
                      required
                      type="email"
                      name="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => updateField("email", e.target.value)}
                    />
                  </div>

                  <RadioGroup
                    label="Preferred Contact Method"
                    name="contact_preference"
                    value={formData.contactPreference}
                    onChange={(v) => updateField("contactPreference", v)}
                    options={[
                      { value: "phone", label: "Phone Call" },
                      { value: "email", label: "Email" },
                      { value: "either", label: "Either is fine" },
                    ]}
                  />
                </div>

                {/* Divider */}
                <div className="border-t border-background-300/30" />

                {/* Section 2: Property & Services */}
                <div className="flex flex-col gap-4 md:gap-5">
                  <SectionHeader
                    number={2}
                    title="Property & Service Details"
                    subtitle="Tell us about your property and what you need done."
                  />

                  <InputField
                    label="Property Address"
                    required
                    type="text"
                    name="address"
                    placeholder="123 Main St, Cicero, NY 13039"
                    value={formData.address}
                    onChange={(e) => updateField("address", e.target.value)}
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <SelectField
                      label="Property Type"
                      required
                      name="property_type"
                      value={formData.propertyType}
                      onChange={(e) => updateField("propertyType", e.target.value)}
                      options={[
                        { value: "", label: "Select property type..." },
                        { value: "residential", label: "Residential" },
                        { value: "commercial", label: "Commercial" },
                        { value: "hoa", label: "HOA / Community" },
                        { value: "both", label: "Both Residential & Commercial" },
                      ]}
                    />
                    <SelectField
                      label="Approximate Property Size"
                      name="property_size"
                      value={formData.propertySize}
                      onChange={(e) => updateField("propertySize", e.target.value)}
                      options={[
                        { value: "", label: "Select size..." },
                        { value: "under-quarter", label: "Under 1/4 acre" },
                        { value: "quarter-half", label: "1/4 – 1/2 acre" },
                        { value: "half-one", label: "1/2 – 1 acre" },
                        { value: "one-two", label: "1 – 2 acres" },
                        { value: "over-two", label: "Over 2 acres" },
                        { value: "not-sure", label: "I'm not sure" },
                      ]}
                    />
                  </div>

                  {/* Services checkboxes */}
                  <div className="flex flex-col gap-2">
                    <span className="label-cinzel">
                      Services Needed <span className="text-primary-500">*</span>
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {serviceCheckboxes.map((svc) => (
                        <label
                          key={svc.value}
                          className={`flex items-center gap-3 px-3 md:px-4 py-3 border cursor-pointer transition-all duration-200 ${
                            formData.services.includes(svc.value)
                              ? "border-primary-500 bg-primary-500/10"
                              : "border-background-300 hover:border-foreground-500"
                          }`}
                        >
                          <input
                            type="checkbox"
                            name="services"
                            value={svc.value}
                            checked={formData.services.includes(svc.value)}
                            onChange={() => toggleService(svc.value)}
                            className="sr-only"
                          />
                          <div
                            className={`w-4 h-4 border flex items-center justify-center flex-shrink-0 transition-colors duration-200 ${
                              formData.services.includes(svc.value)
                                ? "border-primary-500 bg-primary-500"
                                : "border-background-400"
                            }`}
                          >
                            {formData.services.includes(svc.value) && (
                              <i className="ri-check-line text-background-50 text-xs" />
                            )}
                          </div>
                          <span className="text-sm text-foreground-300">{svc.label}</span>
                        </label>
                      ))}
                    </div>
                    {formData.services.length === 0 && formStatus === "error" && (
                      <p className="text-xs text-red-500">Please select at least one service.</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <SelectField
                      label="Service Frequency"
                      name="frequency"
                      value={formData.frequency}
                      onChange={(e) => updateField("frequency", e.target.value)}
                      options={[
                        { value: "", label: "Select frequency..." },
                        { value: "one-time", label: "One-time service" },
                        { value: "weekly", label: "Weekly" },
                        { value: "biweekly", label: "Bi-weekly" },
                        { value: "monthly", label: "Monthly" },
                        { value: "not-sure", label: "Not sure yet" },
                      ]}
                    />
                    <SelectField
                      label="How soon do you need this?"
                      name="urgency"
                      value={formData.urgency}
                      onChange={(e) => updateField("urgency", e.target.value)}
                      options={[
                        { value: "", label: "Select timeline..." },
                        { value: "asap", label: "ASAP – as soon as possible" },
                        { value: "week", label: "Within a week" },
                        { value: "two-weeks", label: "Within 2 weeks" },
                        { value: "month", label: "This month" },
                        { value: "browsing", label: "Just browsing / getting ideas" },
                      ]}
                    />
                  </div>

                  <SelectField
                    label="How did you hear about us?"
                    name="referral_source"
                    value={formData.referralSource}
                    onChange={(e) => updateField("referralSource", e.target.value)}
                    options={[
                      { value: "", label: "Select source..." },
                      { value: "facebook", label: "Facebook" },
                      { value: "google", label: "Google Search" },
                      { value: "referral", label: "Friend or neighbor referral" },
                      { value: "drive-by", label: "Drove by / saw our work" },
                      { value: "nextdoor", label: "Nextdoor" },
                      { value: "other", label: "Other" },
                    ]}
                  />
                </div>

                {/* Divider */}
                <div className="border-t border-background-300/30" />

                {/* Section 3: Property Access */}
                <div className="flex flex-col gap-4 md:gap-5">
                  <SectionHeader
                    number={3}
                    title="Property Access & Final Details"
                    subtitle="These details help us prepare properly and keep everyone safe."
                  />

                  <RadioGroup
                    label="Does your property have a fence?"
                    name="has_fence"
                    value={formData.hasFence}
                    onChange={(v) => updateField("hasFence", v)}
                    options={[
                      { value: "yes", label: "Yes" },
                      { value: "no", label: "No" },
                    ]}
                  />

                  <RadioGroup
                    label="Are there any locked gates or access codes?"
                    name="has_gate"
                    value={formData.hasGate}
                    onChange={(v) => updateField("hasGate", v)}
                    options={[
                      { value: "yes", label: "Yes – there are gates" },
                      { value: "no", label: "No – open access" },
                    ]}
                  />

                  <RadioGroup
                    label="Do you have dogs or pets on the property?"
                    name="has_pets"
                    value={formData.hasPets}
                    onChange={(v) => updateField("hasPets", v)}
                    options={[
                      { value: "yes", label: "Yes – we have pets" },
                      { value: "no", label: "No pets" },
                    ]}
                  />

                  <div className="flex flex-col gap-1.5">
                    <label className="label-cinzel">
                      Any special terrain, slopes, or obstacles?
                    </label>
                    <input
                      type="text"
                      name="obstacles"
                      placeholder="E.g. steep hill, large rocks, irrigation system, etc."
                      className="dark-input w-full px-3 md:px-4 py-3"
                      value={formData.obstacles}
                      onChange={(e) => updateField("obstacles", e.target.value)}
                    />
                  </div>

                  <SelectField
                    label="Best time to reach you"
                    name="best_contact_time"
                    value={formData.bestContactTime}
                    onChange={(e) => updateField("bestContactTime", e.target.value)}
                    options={[
                      { value: "", label: "Select time..." },
                      { value: "morning", label: "Morning (7 AM – 12 PM)" },
                      { value: "afternoon", label: "Afternoon (12 PM – 5 PM)" },
                      { value: "evening", label: "Evening (5 PM – 7 PM)" },
                      { value: "anytime", label: "Anytime" },
                    ]}
                  />

                  <div className="flex flex-col gap-1.5">
                    <label className="label-cinzel">
                      Additional Notes or Special Requests
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      maxLength={500}
                      placeholder="Anything else you'd like us to know?"
                      className="dark-input w-full px-3 md:px-4 py-3 resize-none"
                      value={formData.message}
                      onChange={(e) => updateField("message", e.target.value)}
                    />
                    <span className="text-xs text-foreground-600 self-end">
                      {formData.message.length}/500
                    </span>
                  </div>
                </div>

                {/* Submit button */}
                <div className="border-t border-background-300/30 pt-2">
                  <button
                    type="submit"
                    disabled={formStatus === "submitting"}
                    className="btn-gold w-full sm:w-auto flex items-center justify-center gap-2 text-base"
                  >
                    {formStatus === "submitting" ? (
                      <>
                        <i className="ri-loader-4-line animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <i className="ri-send-plane-line" />
                        Submit Estimate Request
                      </>
                    )}
                  </button>
                </div>

                {/* Success/Error messages */}
                {formStatus === "success" && (
                  <div className="p-5 border border-primary-500/30 bg-primary-500/5 text-center">
                    <div className="w-8 h-8 mx-auto mb-3 flex items-center justify-center text-primary-500">
                      <i className="ri-check-double-line text-lg" />
                    </div>
                    <p className="text-primary-500 font-cinzel text-sm tracking-wider uppercase mb-1">
                      Request Received!
                    </p>
                    <p className="text-sm text-foreground-400">
                      Thanks, {formData.name || "we got it"}! We'll review your details and get back to you within 24 hours with your free estimate.
                    </p>
                  </div>
                )}
                {formStatus === "error" && (
                  <div className="p-4 border border-red-500/30 bg-red-500/5 text-center">
                    <p className="text-sm text-red-500">
                      Please select at least one service before submitting.
                    </p>
                  </div>
                )}

                <p className="text-xs text-center text-foreground-600">
                  We respect your privacy. Your information will never be shared with third parties.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
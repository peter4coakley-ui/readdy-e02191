import type { BookingDetails } from "./types";

interface DetailsFormProps {
  details: BookingDetails;
  onChange: (details: BookingDetails) => void;
}

const sizeOptions = [
  { value: "", label: "Select property size..." },
  { value: "under-quarter", label: "Under 1/4 acre" },
  { value: "quarter-half", label: "1/4 – 1/2 acre" },
  { value: "half-one", label: "1/2 – 1 acre" },
  { value: "one-two", label: "1 – 2 acres" },
  { value: "over-two", label: "Over 2 acres" },
  { value: "not-sure", label: "I'm not sure" },
];

export default function DetailsForm({ details, onChange }: DetailsFormProps) {
  const update = (field: keyof BookingDetails, value: string) => {
    onChange({ ...details, [field]: value });
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="text-center">
        <div className="label-cinzel mb-3">Step 3</div>
        <h2 className="text-2xl md:text-3xl font-bold mb-3 font-display">
          Property{" "}
          <span className="text-gold-gradient">Details</span>
        </h2>
        <div className="ornament-divider max-w-[180px] mx-auto mb-4">
          <span>◆</span>
        </div>
        <p className="max-w-lg mx-auto text-sm text-foreground-400 leading-relaxed">
          Tell us about your property so we arrive prepared with the right equipment and crew.
        </p>
      </div>

      <div className="max-w-2xl mx-auto w-full">
        <div className="p-6 md:p-8 bg-background-100/30 border border-background-300/30 flex flex-col gap-5">
          {/* Email */}
          <div className="flex flex-col gap-1.5">
            <label className="label-cinzel">
              Email Address <span className="text-primary-500">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={details.email}
              onChange={(e) => update("email", e.target.value)}
              placeholder="you@email.com"
              className="dark-input w-full px-4 py-3"
              required
            />
            <span className="text-xs text-foreground-600">We'll send your booking confirmation here.</span>
          </div>

          {/* Address */}
          <div className="flex flex-col gap-1.5">
            <label className="label-cinzel">
              Property Address <span className="text-primary-500">*</span>
            </label>
            <input
              type="text"
              value={details.address}
              onChange={(e) => update("address", e.target.value)}
              placeholder="123 Main Street"
              className="dark-input w-full px-4 py-3"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="label-cinzel">
                City <span className="text-primary-500">*</span>
              </label>
              <input
                type="text"
                value={details.city}
                onChange={(e) => update("city", e.target.value)}
                placeholder="Cicero"
                className="dark-input w-full px-4 py-3"
                required
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="label-cinzel">
                ZIP Code <span className="text-primary-500">*</span>
              </label>
              <input
                type="text"
                value={details.zip}
                onChange={(e) => update("zip", e.target.value)}
                placeholder="13039"
                className="dark-input w-full px-4 py-3"
                required
              />
            </div>
          </div>

          {/* Property Size */}
          <div className="flex flex-col gap-1.5">
            <label className="label-cinzel">Approximate Property Size</label>
            <select
              value={details.propertySize}
              onChange={(e) => update("propertySize", e.target.value)}
              className="dark-input w-full px-4 py-3 appearance-none cursor-pointer"
            >
              {sizeOptions.map((opt) => (
                <option key={opt.value} value={opt.value} disabled={opt.value === ""}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Job Description */}
          <div className="flex flex-col gap-1.5">
            <label className="label-cinzel">
              Job Description <span className="text-primary-500">*</span>
            </label>
            <textarea
              value={details.jobDescription}
              onChange={(e) => update("jobDescription", e.target.value)}
              rows={3}
              maxLength={500}
              placeholder="Describe what you need done — any specific areas, special requests, or things we should pay extra attention to."
              className="dark-input w-full px-4 py-3 resize-none"
              required
            />
            <span className="text-xs text-foreground-600 self-end">
              {details.jobDescription.length}/500
            </span>
          </div>

          {/* Access Notes */}
          <div className="flex flex-col gap-1.5">
            <label className="label-cinzel">Access Notes (optional)</label>
            <textarea
              value={details.accessNotes}
              onChange={(e) => update("accessNotes", e.target.value)}
              rows={2}
              maxLength={300}
              placeholder="Any gates, fences, pets, or special access instructions we should know about?"
              className="dark-input w-full px-4 py-3 resize-none"
            />
            <span className="text-xs text-foreground-600 self-end">
              {details.accessNotes.length}/300
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
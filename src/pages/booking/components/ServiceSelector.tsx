import type { BookingService } from "./types";

const services: BookingService[] = [
  {
    id: "lawn-mowing",
    name: "Lawn Mowing",
    description: "Professional cut with sharp blades for a clean, healthy finish. Includes string trimming along edges.",
    price: 45,
    icon: "ri-scissors-cut-line",
  },
  {
    id: "trimming-edging",
    name: "Trimming & Edging",
    description: "Crisp edges along driveways, walkways, and beds. String trimming around trees and obstacles.",
    price: 40,
    icon: "ri-edit-line",
  },
  {
    id: "blowing-cleanup",
    name: "Blowing & Cleanup",
    description: "Thorough blowing of all hard surfaces, grass clippings removed from walks and drive.",
    price: 30,
    icon: "ri-windy-line",
  },
  {
    id: "mulch-installation",
    name: "Mulch Installation",
    description: "Premium mulch delivery and installation. Includes bed prep and weed barrier as needed.",
    price: 150,
    icon: "ri-plant-line",
  },
  {
    id: "seasonal-cleanup",
    name: "Seasonal Cleanup",
    description: "Full spring or fall cleanup. Leaf removal, bed clearing, pruning, and debris haul-away.",
    price: 200,
    icon: "ri-leaf-line",
  },
  {
    id: "leaf-removal",
    name: "Leaf Removal",
    description: "Efficient leaf collection and removal. Lawn left clean and ready for the season ahead.",
    price: 75,
    icon: "ri-delete-back-line",
  },
  {
    id: "hedge-trimming",
    name: "Hedge & Shrub Trimming",
    description: "Precision shaping and trimming of hedges, shrubs, and ornamental bushes. Clean cuts, healthy growth.",
    price: 85,
    icon: "ri-scissors-line",
  },
  {
    id: "custom",
    name: "Custom Services",
    description: "Have something specific in mind? We'll create a tailored solution for your unique landscaping needs.",
    price: null,
    icon: "ri-tools-line",
  },
];

interface ServiceSelectorProps {
  selected: BookingService | null;
  onSelect: (service: BookingService) => void;
}

export default function ServiceSelector({ selected, onSelect }: ServiceSelectorProps) {
  return (
    <div className="flex flex-col gap-6">
      <div className="text-center">
        <div className="label-cinzel mb-3">Step 1</div>
        <h2 className="text-2xl md:text-3xl font-bold mb-3 font-display">
          Select Your{" "}
          <span className="text-gold-gradient">Landscaping Service</span>
        </h2>
        <div className="ornament-divider max-w-[180px] mx-auto mb-4">
          <span>◆</span>
        </div>
        <p className="max-w-lg mx-auto text-sm text-foreground-400 leading-relaxed">
          Choose the service you need. Every service includes our signature attention to detail and satisfaction guarantee.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {services.map((service) => {
          const isSelected = selected?.id === service.id;
          return (
            <button
              key={service.id}
              onClick={() => onSelect(service)}
              className={`text-left p-4 md:p-5 border transition-all duration-300 cursor-pointer group ${
                isSelected
                  ? "border-primary-500 bg-primary-500/10"
                  : "border-background-300/30 bg-background-100/30 hover:border-foreground-500/50"
              }`}
            >
              <div
                className={`w-10 h-10 flex items-center justify-center mb-3 md:mb-4 transition-colors duration-300 ${
                  isSelected ? "text-primary-500" : "text-foreground-500 group-hover:text-primary-500"
                }`}
              >
                <i className={`${service.icon} text-xl`} />
              </div>
              <h3 className="text-sm font-semibold text-foreground-100 mb-1.5 font-display">
                {service.name}
              </h3>
              <p className="text-xs text-foreground-500 leading-relaxed mb-3">
                {service.description}
              </p>
              <div className={`text-sm font-semibold font-cinzel ${
                isSelected ? "text-primary-500" : "text-foreground-300"
              }`}>
                {service.price !== null ? `Starting at $${service.price}` : "Custom Quote"}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export { services };
export interface BookingService {
  id: string;
  name: string;
  description: string;
  price: number | null;
  icon: string;
}

export interface BookingDetails {
  email: string;
  address: string;
  city: string;
  zip: string;
  propertySize: string;
  jobDescription: string;
  accessNotes: string;
}

export type BookingStep = "service" | "datetime" | "details" | "review";
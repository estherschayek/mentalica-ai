/**
 * HTTP calls to therapist backend API.
 */
export type TherapistRegistrationPayload = {
  firstName: string;
  lastName: string;
  countryCode: string;
  phone: string;
  organization: string | null;
  country: string;
  city: string | null;
  email: string;
  password: string;
  education: string;
  academicDegree: string;
  yearsExperience: string;
  certificationNo: string | null;
  specializations: string[];
  methodologies: string[];
  languages: string[];
  currency: string | null;
  fullSessionPrice: string | null;
  shortSessionPrice: string | null;
  videoChat: boolean;
  chatRoutersBuilder: boolean;
  groupFacilitator: boolean;
  profilePhotoBase64: string | null;
};

export function getApiBase(): string {
  return (process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000").replace(/\/$/, "");
}

export function submitTherapistRegistration(
  payload: TherapistRegistrationPayload
): Promise<Response> {
  return fetch(`${getApiBase()}/api/therapist-registrations`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

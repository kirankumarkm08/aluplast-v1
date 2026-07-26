export interface ConsultationValues {
  fullName: string;
  email: string;
  phone: string;
  state: string;
  city: string;
  projectType: string;
  propertyType: string;
  windowCount: string;
  message: string;
  consent: boolean;
}

export type ConsultationErrors = Partial<Record<keyof ConsultationValues, string>>;

export const emptyConsultation: ConsultationValues = {
  fullName: "",
  email: "",
  phone: "",
  state: "",
  city: "",
  projectType: "",
  propertyType: "",
  windowCount: "",
  message: "",
  consent: false,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
const PHONE_PATTERN = /^[+]?[\d\s-]{8,16}$/;

export function validateConsultation(values: ConsultationValues): ConsultationErrors {
  const errors: ConsultationErrors = {};

  if (values.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }
  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Enter a valid email address, for example name@company.com.";
  }
  if (!PHONE_PATTERN.test(values.phone.trim())) {
    errors.phone = "Enter a phone number we can reach you on.";
  }
  if (!values.state) {
    errors.state = "Select your state.";
  }
  if (values.city.trim().length < 2) {
    errors.city = "Enter your city.";
  }
  if (!values.projectType) {
    errors.projectType = "Select the type of project.";
  }
  if (!values.propertyType) {
    errors.propertyType = "Select your property type.";
  }
  if (!values.windowCount) {
    errors.windowCount = "Select an approximate number of windows.";
  }
  if (!values.consent) {
    errors.consent = "Please accept the contact consent to continue.";
  }

  return errors;
}

/**
 * Isolated submit handler.
 * Replace the body with a real API call (server function or CRM endpoint)
 * when the backend is available. Nothing is transmitted today.
 */
export async function submitConsultation(values: ConsultationValues): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 900));
  if (process.env.NODE_ENV === "development") {
    console.info("[consultation] captured locally, no endpoint connected", {
      ...values,
      email: "[redacted]",
      phone: "[redacted]",
    });
  }
}

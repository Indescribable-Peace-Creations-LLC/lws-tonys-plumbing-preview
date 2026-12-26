export type EstimateFields = {
  name: string;
  phone: string;
  email: string;
  details: string;
};

export type EstimateErrors = Partial<Record<keyof EstimateFields, string>>;

function nationalDigits(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("1")) {
    return digits.slice(1);
  }
  return digits;
}

export function validateEstimate(fields: EstimateFields): EstimateErrors {
  const errors: EstimateErrors = {};
  const name = fields.name.trim();
  const email = fields.email.trim();
  const details = fields.details.trim();

  if (name.length < 2) {
    errors.name = "Enter your name.";
  }

  if (nationalDigits(fields.phone).length !== 10) {
    errors.phone = "Enter a 10-digit phone number.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter an email address.";
  }

  if (details.length < 10) {
    errors.details = "Describe the plumbing job in a short sentence.";
  }

  return errors;
}

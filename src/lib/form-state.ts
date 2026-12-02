export type FormState = {
  status: "idle" | "success" | "error";
  message?: string;
  /** field name → error message */
  errors?: Record<string, string>;
};

export const initialFormState: FormState = { status: "idle" };

/** Contact Form 7 default wording, as on the live site. */
export const MSG = {
  required: "Please fill out this field.",
  email: "Please enter an email address.",
  invalid: "One or more fields have an error. Please check and try again.",
  sent: "Thank you for your message. It has been sent.",
  failed: "There was an error trying to send your message. Please try again later.",
};

import { useId, useState, type FormEvent } from "react";
import { business } from "../data/business";
import {
  validateEstimate,
  type EstimateErrors,
  type EstimateFields,
} from "../lib/estimate";

const emptyFields: EstimateFields = {
  name: "",
  phone: "",
  email: "",
  details: "",
};

export function EstimateForm() {
  const formId = useId();
  const [fields, setFields] = useState<EstimateFields>(emptyFields);
  const [errors, setErrors] = useState<EstimateErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [edited, setEdited] = useState<Partial<Record<keyof EstimateFields, boolean>>>(
    {},
  );

  function update<K extends keyof EstimateFields>(key: K, value: string) {
    const next = { ...fields, [key]: value };
    setFields(next);
    if (errors[key]) {
      const nextErrors = validateEstimate(next);
      setErrors((current) => ({ ...current, [key]: nextErrors[key] }));
    }
  }

  function onBlur(key: keyof EstimateFields) {
    if (!edited[key]) {
      return;
    }
    const nextErrors = validateEstimate(fields);
    setErrors((current) => ({ ...current, [key]: nextErrors[key] }));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateEstimate(fields);
    setErrors(nextErrors);
    const firstInvalid = (["name", "phone", "email", "details"] as const).find(
      (key) => nextErrors[key],
    );
    if (firstInvalid) {
      const field = event.currentTarget.elements.namedItem(firstInvalid);
      if (field instanceof HTMLElement) {
        field.focus();
      }
      return;
    }
    setSubmitted(true);
  }

  return (
    <section id="estimate" className="bg-stone">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-16 md:px-8 md:py-24">
        <div>
          <h2 id={`${formId}-heading`} className="font-serif text-3xl leading-tight font-medium text-ink md:text-4xl">
            Request an estimate
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft">
            Use this form to draft a note. It stays on this page. To reach the
            shop, call or email directly.
          </p>
        </div>

        {submitted ? (
          <div
            className="border border-stone-line bg-paper px-6 py-8"
            role="status"
            aria-live="polite"
          >
            <h3 className="font-serif text-2xl text-ink">Preview request recorded</h3>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">
              This page kept the note in the browser only. Nothing was sent to
              Tony&apos;s Plumbing LLC. Call{" "}
              <a href={business.phoneHref} className="inline-flex min-h-12 items-center font-semibold text-ink">
                {business.phoneDisplay}
              </a>{" "}
              or email{" "}
              <a href={business.emailHref} className="inline-flex min-h-12 items-center font-semibold break-all text-ink">
                {business.email}
              </a>{" "}
              to follow up.
            </p>
          </div>
        ) : (
          <form
            aria-labelledby={`${formId}-heading`}
            className="space-y-5"
            noValidate
            onSubmit={onSubmit}
          >
            <Field
              id="name"
              label="Name"
              autoComplete="name"
              value={fields.name}
              error={errors.name}
              onBlur={() => onBlur("name")}
              onChange={(value) => {
                setEdited((current) => ({ ...current, name: true }));
                update("name", value);
              }}
            />
            <Field
              id="phone"
              label="Phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={fields.phone}
              error={errors.phone}
              onBlur={() => onBlur("phone")}
              onChange={(value) => {
                setEdited((current) => ({ ...current, phone: true }));
                update("phone", value);
              }}
            />
            <Field
              id="email"
              label="Email"
              type="email"
              autoComplete="email"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              value={fields.email}
              error={errors.email}
              onBlur={() => onBlur("email")}
              onChange={(value) => {
                setEdited((current) => ({ ...current, email: true }));
                update("email", value);
              }}
            />
            <div>
              <label htmlFor="details" className="mb-1.5 block text-base font-semibold text-ink">
                What do you need help with?
              </label>
              <textarea
                id="details"
                name="details"
                required
                rows={5}
                value={fields.details}
                aria-invalid={errors.details ? true : undefined}
                aria-describedby={errors.details ? "details-error" : undefined}
                className="min-h-32 w-full rounded-sm border border-stone-line bg-paper px-3 py-3 text-base text-ink"
                onBlur={() => onBlur("details")}
                onChange={(event) => {
                  setEdited((current) => ({ ...current, details: true }));
                  update("details", event.target.value);
                }}
              />
              {errors.details ? (
                <p id="details-error" className="mt-2 text-base text-copper">
                  {errors.details}
                </p>
              ) : null}
            </div>
            <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-start">
              <button
                type="submit"
                className="inline-flex min-h-12 w-full shrink-0 items-center justify-center rounded-sm bg-slate px-5 text-base font-semibold text-stone sm:w-auto"
              >
                Preview Request
              </button>
              <p className="text-base leading-relaxed text-ink-soft">
                This form is a client-side preview and does not send a message.
                Call{" "}
                <a href={business.phoneHref} className="inline-flex min-h-12 items-center font-semibold text-ink">
                  {business.phoneDisplay}
                </a>{" "}
                or email{" "}
                <a href={business.emailHref} className="inline-flex min-h-12 items-center font-semibold break-all text-ink">
                  {business.email}
                </a>{" "}
                directly.
              </p>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

type FieldProps = {
  id: keyof EstimateFields;
  label: string;
  value: string;
  error?: string;
  type?: string;
  inputMode?: "tel" | "email" | "text";
  autoComplete?: string;
  autoCapitalize?: string;
  autoCorrect?: string;
  spellCheck?: boolean;
  onBlur: () => void;
  onChange: (value: string) => void;
};

function Field({
  id,
  label,
  value,
  error,
  type = "text",
  inputMode,
  autoComplete,
  autoCapitalize,
  autoCorrect,
  spellCheck,
  onBlur,
  onChange,
}: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-base font-semibold text-ink">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        inputMode={inputMode}
        autoComplete={autoComplete}
        autoCapitalize={autoCapitalize}
        autoCorrect={autoCorrect}
        spellCheck={spellCheck}
        required
        value={value}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className="min-h-12 w-full rounded-sm border border-stone-line bg-paper px-3 text-base text-ink"
        onBlur={onBlur}
        onChange={(event) => onChange(event.target.value)}
      />
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-base text-copper">
          {error}
        </p>
      ) : null}
    </div>
  );
}

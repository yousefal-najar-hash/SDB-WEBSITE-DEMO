"use client";

import { FormEvent, useState } from "react";
import { useLanguage } from "@/components/language-provider";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const initialState: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function ContactForm() {
  const { t } = useLanguage();
  const [values, setValues] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(nextValues: FormState): FormErrors {
    const nextErrors: FormErrors = {};
    if (!nextValues.name.trim()) nextErrors.name = t.contact.errors.nameRequired;
    if (!nextValues.email.trim()) {
      nextErrors.email = t.contact.errors.emailRequired;
    } else if (!isValidEmail(nextValues.email.trim())) {
      nextErrors.email = t.contact.errors.emailInvalid;
    }
    if (!nextValues.subject.trim()) {
      nextErrors.subject = t.contact.errors.subjectRequired;
    }
    if (!nextValues.message.trim()) {
      nextErrors.message = t.contact.errors.messageRequired;
    } else if (nextValues.message.trim().length < 20) {
      nextErrors.message = t.contact.errors.messageShort;
    }
    return nextErrors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false);
      return;
    }
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <Card className="space-y-4 bg-brand-50/60">
        <h3 className="text-xl font-semibold text-slate-900">
          {t.contact.successTitle}
        </h3>
        <p className="text-sm leading-6 text-slate-600">
          {t.contact.successMessage}
        </p>
        <Button
          type="button"
          variant="secondary"
          onClick={() => {
            setValues(initialState);
            setErrors({});
            setSubmitted(false);
          }}
        >
          {t.contact.sendAnother}
        </Button>
      </Card>
    );
  }

  return (
    <Card>
      <form className="space-y-5" onSubmit={handleSubmit} noValidate>
        <div>
          <h3 className="text-xl font-semibold text-slate-900">
            {t.contact.formTitle}
          </h3>
          <p className="mt-1 text-sm text-slate-600">{t.contact.formSubtitle}</p>
        </div>

        <Field
          id="name"
          label={t.contact.nameLabel}
          error={errors.name}
        >
          <input
            id="name"
            name="name"
            value={values.name}
            onChange={(event) =>
              setValues((current) => ({ ...current, name: event.target.value }))
            }
            placeholder={t.contact.namePlaceholder}
            className={inputClass(Boolean(errors.name))}
            autoComplete="name"
          />
        </Field>

        <Field
          id="email"
          label={t.contact.emailFieldLabel}
          error={errors.email}
        >
          <input
            id="email"
            name="email"
            type="email"
            value={values.email}
            onChange={(event) =>
              setValues((current) => ({ ...current, email: event.target.value }))
            }
            placeholder={t.contact.emailPlaceholder}
            className={inputClass(Boolean(errors.email))}
            autoComplete="email"
          />
        </Field>

        <Field
          id="subject"
          label={t.contact.subjectLabel}
          error={errors.subject}
        >
          <input
            id="subject"
            name="subject"
            value={values.subject}
            onChange={(event) =>
              setValues((current) => ({
                ...current,
                subject: event.target.value,
              }))
            }
            placeholder={t.contact.subjectPlaceholder}
            className={inputClass(Boolean(errors.subject))}
          />
        </Field>

        <Field
          id="message"
          label={t.contact.messageLabel}
          error={errors.message}
        >
          <textarea
            id="message"
            name="message"
            rows={5}
            value={values.message}
            onChange={(event) =>
              setValues((current) => ({
                ...current,
                message: event.target.value,
              }))
            }
            placeholder={t.contact.messagePlaceholder}
            className={`${inputClass(Boolean(errors.message))} resize-y`}
          />
        </Field>

        <Button type="submit">{t.contact.submit}</Button>
      </form>
    </Card>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-slate-700">
        {label}
      </label>
      {children}
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
    </div>
  );
}

function inputClass(hasError: boolean) {
  return `w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:ring-2 focus:ring-brand-500 ${
    hasError
      ? "border-red-400 focus:border-red-400"
      : "border-slate-300 focus:border-brand-500"
  }`;
}

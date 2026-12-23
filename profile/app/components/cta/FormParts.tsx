"use client";

import { useRef, useState } from "react";
import { LuX } from "react-icons/lu";
import PhoneInput from "react-phone-number-input";
import flags from "react-phone-number-input/flags";
import "react-phone-number-input/style.css";
import type { ZodType } from "zod";

export const field =
  "mt-2 w-full rounded-2xl border border-ink/15 bg-white px-4 py-3 text-body font-normal outline-none focus:border-brand focus:ring-2 focus:ring-brand/30 aria-invalid:border-red-600";
export const label = "block text-small font-semibold";
export const submit =
  "inline-flex h-14 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#c2410c] px-8 text-body font-semibold text-white transition-colors hover:bg-[#9a2f00] disabled:opacity-60";

export type Status = "idle" | "sending" | "sent" | "error";

// shared validation and sending logic for both popups
export function useEmailForm<T>(schema: ZodType<T>, send: (data: T) => Promise<unknown>) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const clear = (name: string) => setErrors((current) => ({ ...current, [name]: "" }));

  const check = (name: string) => ({
    name,
    id: name,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  async function submitForm(form: HTMLFormElement, extra: Record<string, string>) {
    const values: Record<string, unknown> = { ...Object.fromEntries(new FormData(form)), ...extra };
    const result = schema.safeParse(values);

    if (!result.success) {
      const found: Record<string, string> = {};
      for (const issue of result.error.issues) found[String(issue.path[0])] ??= issue.message;
      setErrors(found);
      form.querySelector<HTMLElement>(`[name="${Object.keys(found)[0]}"]`)?.focus();
      return false;
    }

    setErrors({});
    setStatus("sending");
    try {
      if (!values.website) await send(result.data); // bots fill the hidden "website" field
      setStatus("sent");
      return true;
    } catch {
      setStatus("error");
      return false;
    }
  }

  return { status, setStatus, errors, check, clear, submitForm };
}

export function FieldError({ name, message }: { name: string; message?: string }) {
  if (!message) return null;
  return (
    <span id={`${name}-error`} role="alert" className="mt-1 block text-small font-medium text-red-700">
      {message}
    </span>
  );
}

type PhoneProps = {
  text: string;
  value?: string;
  onChange: (value?: string) => void;
  error?: string;
  inputProps: { name: string; id: string };
};

export function PhoneField({ text, value, onChange, error, inputProps }: PhoneProps) {
  return (
    <div>
      <label htmlFor={inputProps.id} className={label}>{text}</label>
      <PhoneInput
        {...inputProps}
        flags={flags}
        defaultCountry="LK"
        limitMaxLength
        autoComplete="tel"
        value={value}
        onChange={onChange}
        className={`${field} focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/30 has-[input[aria-invalid=true]]:border-red-600 [&_input]:w-full [&_input]:min-w-0 [&_input]:bg-transparent [&_input]:outline-none`}
      />
      <FieldError name={inputProps.name} message={error} />
    </div>
  );
}

type ModalProps = {
  trigger: React.ReactNode;
  triggerClass: string;
  title: string;
  subtitle: string;
  onOpen: () => void;
  children: React.ReactNode;
};

export function Modal({ trigger, triggerClass, title, subtitle, onOpen, children }: ModalProps) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        className={triggerClass}
        onClick={() => {
          onOpen();
          dialog.current?.showModal();
        }}
      >
        {trigger}
      </button>

      <dialog ref={dialog} aria-label={title} className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-xl rounded-3xl bg-white p-6 text-left text-ink shadow-2xl backdrop:bg-ink/50 backdrop:backdrop-blur-md md:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-title font-medium">{title}</h2>
            <p className="mt-2 text-body text-muted">{subtitle}</p>
          </div>
          <button type="button" onClick={() => dialog.current?.close()} aria-label="Close" className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-surface">
            <LuX aria-hidden="true" className="size-5" />
          </button>
        </div>
        {children}
      </dialog>
    </>
  );
}
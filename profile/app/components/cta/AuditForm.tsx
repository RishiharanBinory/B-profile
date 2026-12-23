"use client";

import { useState } from "react";
import { LuArrowUpRight } from "react-icons/lu";
import { auditSchema } from "../cta/auditSchema";
import { FieldError, Modal, PhoneField, field, label, submit, useEmailForm } from "../cta/FormParts";
import { confirmToClient, notifyTeam } from "../cta/sendEmail";

export default function AuditForm({ className = "" }: { className?: string }) {
  const [whatsapp, setWhatsapp] = useState<string>();
  const { status, setStatus, errors, check, clear, submitForm } = useEmailForm(auditSchema, async (data) => {
    await notifyTeam("New website audit request", data.email, {
      "Full name": data.name,
      Website: data.url,
      WhatsApp: data.whatsapp,
      Email: data.email,
      Concerns: data.concerns,
    });
    // the request has arrived, so a failed confirmation shouldn't show an error
    await confirmToClient(data.email).catch(console.error);
  });
  const sent = status === "sent";

  return (
    <Modal
      trigger={<>Request a free audit <LuArrowUpRight aria-hidden="true" className="size-5" /></>}
      triggerClass={`${submit} ${className}`}
      title={sent ? "You’re all set!" : "Get a free website audit."}
      subtitle={sent ? "We’ve received your website audit request. Our team will review your website and get in touch with you shortly." : "Tell us where to look."}
      onOpen={() => sent && setStatus("idle")}
    >
      {!sent && (
        <form
          noValidate
          className="mt-6 grid gap-4 sm:grid-cols-2"
          onChange={(e) => clear((e.target as unknown as HTMLInputElement).name)}
          onSubmit={async (e) => {
            e.preventDefault();
            if (await submitForm(e.currentTarget, { whatsapp: whatsapp ?? "" })) setWhatsapp(undefined);
          }}
        >
          <label className={label}>
            Full name
            <input {...check("name")} autoComplete="name" maxLength={100} className={field} />
            <FieldError name="name" message={errors.name} />
          </label>
          <label className={label}>
            Website URL
            <input {...check("url")} inputMode="url" autoComplete="url" placeholder="yourwebsite.com" className={field} />
            <FieldError name="url" message={errors.url} />
          </label>
          <PhoneField
            text="WhatsApp number"
            inputProps={check("whatsapp")}
            value={whatsapp}
            error={errors.whatsapp}
            onChange={(value) => {
              setWhatsapp(value);
              clear("whatsapp");
            }}
          />
          <label className={label}>
            Email address
            <input {...check("email")} type="email" autoComplete="email" maxLength={200} className={field} />
            <FieldError name="email" message={errors.email} />
          </label>
          <label className={`${label} sm:col-span-2`}>
            Anything you’d like us to look at?
            <textarea {...check("concerns")} rows={3} maxLength={2000} placeholder="Tell us about any issues or concerns" className={field} />
          </label>

          <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

          {status === "error" && (
            <p role="alert" className="text-small font-medium text-red-700 sm:col-span-2">
              Sorry, that didn’t send. Please try again or email hello@binoryhq.com.
            </p>
          )}

          <button type="submit" disabled={status === "sending"} className={`${submit} sm:col-span-2`}>
            {status === "sending" ? "Sending…" : "Request my free audit"}
            <LuArrowUpRight aria-hidden="true" className="size-5" />
          </button>
          <p className="text-center text-small text-muted sm:col-span-2">100% free. No obligation. No hidden charges.</p>
        </form>
      )}
    </Modal>
  );
}
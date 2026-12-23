"use client";

import { useState } from "react";
import { LuChevronDown } from "react-icons/lu";
import { services } from "../content/services";
import { enquirySchema } from "./enquirySchema";
import { FieldError, Modal, PhoneField, field, label, submit, useEmailForm } from "../cta/FormParts";
import { notifyTeam } from "../cta/sendEmail";

export default function EnquiryForm() {
  const [phone, setPhone] = useState<string>();
  const { status, setStatus, errors, check, clear, submitForm } = useEmailForm(enquirySchema, (data) =>
    notifyTeam(`New enquiry: ${data.service}`, data.email, {
      Name: data.name,
      Company: data.company,
      Email: data.email,
      Phone: data.phone,
      Service: data.service,
      Project: data.message,
    }),
  );
  const sent = status === "sent";

  return (
    <Modal
      trigger="Send an enquiry"
      triggerClass="inline-flex h-14 cursor-pointer items-center rounded-full bg-[#2a140d] px-8 text-body font-semibold text-white transition-colors hover:bg-ink"
      title={sent ? "Thank you." : "Let’s build your website."}
      subtitle={sent ? "Your enquiry has been sent. We’ll be in touch soon." : "Tell us what you need."}
      onOpen={() => sent && setStatus("idle")}
    >
      {!sent && (
        <form
          noValidate
          className="mt-6 grid gap-4 sm:grid-cols-2"
          onChange={(e) => clear((e.target as unknown as HTMLInputElement).name)}
          onSubmit={async (e) => {
            e.preventDefault();
            if (await submitForm(e.currentTarget, { phone: phone ?? "" })) setPhone(undefined);
          }}
        >
          <label className={label}>
            Name
            <input {...check("name")} autoComplete="name" maxLength={100} className={field} />
            <FieldError name="name" message={errors.name} />
          </label>
          <label className={label}>
            Company name
            <input {...check("company")} autoComplete="organization" maxLength={100} className={field} />
          </label>
          <label className={label}>
            Email
            <input {...check("email")} type="email" autoComplete="email" maxLength={200} className={field} />
            <FieldError name="email" message={errors.email} />
          </label>
          <PhoneField
            text="Phone"
            inputProps={check("phone")}
            value={phone}
            error={errors.phone}
            onChange={(value) => {
              setPhone(value);
              clear("phone");
            }}
          />
          <label className={`${label} sm:col-span-2`}>
            What do you need?
            <span className="relative block">
              <select {...check("service")} defaultValue="" className={`${field} cursor-pointer appearance-none pr-12`}>
                <option value="" disabled>Choose a service</option>
                {services.items.map((item) => (
                  <option key={item.title}>{item.title}</option>
                ))}
              </select>
              <LuChevronDown aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 mt-1 size-5 -translate-y-1/2 text-muted" />
            </span>
            <FieldError name="service" message={errors.service} />
          </label>
          <label className={`${label} sm:col-span-2`}>
            Tell us about the project
            <textarea {...check("message")} rows={3} maxLength={3000} className={field} />
            <FieldError name="message" message={errors.message} />
          </label>

          <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

          {status === "error" && (
            <p role="alert" className="text-small font-medium text-red-700 sm:col-span-2">
              Sorry, that didn’t send. Please try again or email hello@binoryhq.com.
            </p>
          )}

          <button type="submit" disabled={status === "sending"} className={`${submit} sm:col-span-2`}>
            {status === "sending" ? "Sending…" : "Send enquiry"}
          </button>
          <p className="text-center text-small text-muted sm:col-span-2">No spam. Your details go straight to the Binory team.</p>
        </form>
      )}
    </Modal>
  );
}
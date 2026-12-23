import { isValidPhoneNumber } from "libphonenumber-js/max";
import { z } from "zod";

export const auditSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(100),
  // accepts "example.com" as well as "https://example.com"
  url: z
    .string()
    .trim()
    .transform((value) => (/^https?:\/\//i.test(value) ? value : `https://${value}`))
    .pipe(z.url({ hostname: z.regexes.domain, error: "Please enter a valid website address." })),
  whatsapp: z.string().refine((value) => isValidPhoneNumber(value, "LK"), "Please enter a valid WhatsApp number for the selected country."),
  email: z.string().trim().pipe(z.email("Please enter a valid email address.")),
  concerns: z.string().trim().max(2000),
});